const asyncErrorWrapper = require("express-async-handler")
const User = require("../Models/user");
const CustomError = require("../Helpers/error/CustomError");
const { sendToken } = require("../Helpers/auth/tokenHelpers");
const sendEmail = require("../Helpers/Libraries/sendEmail");
const { validateUserInput,comparePassword } = require("../Helpers/input/inputHelpers");

const getPrivateData = asyncErrorWrapper((req,res,next) =>{

    return res.status(200).json({
        success:true ,
        message : "You got access to the private data in this route ",
        user : req.user

    })

})

const register = asyncErrorWrapper (async  (req,res,next) => {

    const { username,email , password} = req.body  ;
    
    const newUser = await User.create({
        username,
        email,
        password
    })
    
    sendToken(newUser ,201,res)
  

})

const login  = asyncErrorWrapper (async(req,res,next) => {

    const {email,password} = req.body 

    if(!validateUserInput(email,password)) {

        return next(new CustomError("Please check your inputs",400))
    }

    const user = await User.findOne({email}).select("+password")

    if(!user) {
        
        return next(new CustomError("Invalid credentials",404))
    }

    if(!comparePassword(password,user.password)){
        return next(new CustomError("Please chech your credentails",404))
    }

    sendToken(user ,200,res)  ;
    
})




const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const forgotpassword = asyncErrorWrapper(async (req, res, next) => {
    const { URI, FRONTEND_URL, EMAIL_USERNAME, SMTP_USER, EMAIL_USER, EMAIL_FROM } = process.env;

    const resetEmail = typeof req.body.email === "string" ? req.body.email.trim() : "";

    if (!resetEmail) {
        return next(new CustomError("Please provide an email address", 400));
    }

    const user = await User.findOne({
        email: { $regex: new RegExp(`^${escapeRegex(resetEmail)}$`, "i") }
    });

    if (!user) {
        return next(new CustomError("There is no user with that email", 400));
    }

    const resetPasswordToken = user.getResetPasswordTokenFromUser();

    await user.save();

    const forwardedProto = (req.headers["x-forwarded-proto"] || req.protocol || "https").split(",")[0].trim();
    const requestOrigin = req.get("host") ? `${forwardedProto}://${req.get("host")}` : "";
    const configuredUri = FRONTEND_URL || (URI && !URI.includes("localhost:3000") ? URI : "");
    const baseUrl = (configuredUri || req.headers.origin || requestOrigin || "https://techorcas.com").replace(/\/+$/, "");
    const resetPasswordUrl = `${baseUrl}/resetpassword?resetPasswordToken=${resetPasswordToken}`;
    const senderUser = (EMAIL_USERNAME || SMTP_USER || EMAIL_USER || "").trim();

    const emailTemplate = `
    <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #111827;">
      <h2 style="color: #0A0F29;">Reset Your TechOrcas Password</h2>
      <p>We received a request to reset the password for your account (${user.email}).</p>
      <p style="margin: 24px 0;">
        <a href="${resetPasswordUrl}" target="_blank" rel="noopener noreferrer"
           style="background-color: #00C9C8; color: #061024; padding: 12px 22px; border-radius: 6px; text-decoration: none; font-weight: 600; display: inline-block;">
          Reset Password
        </a>
      </p>
      <p>Or copy and paste this link into your browser:</p>
      <p style="word-break: break-all; color: #2563EB;">${resetPasswordUrl}</p>
      <p style="font-size: 13px; color: #6B7280;">This link will expire in 1 hour. If you did not request this, you can safely ignore this email.</p>
    </div>
    `;

    try {
        await sendEmail({
            from: EMAIL_FROM || (senderUser ? `"TechOrcas" <${senderUser}>` : undefined),
            to: user.email,
            subject: "Reset Your TechOrcas Password",
            text: `Reset your TechOrcas password using this link (expires in 1 hour): ${resetPasswordUrl}`,
            html: emailTemplate
        });

        return res.status(200).json({
            success: true,
            message: "Password reset link sent to your email."
        });
    } catch (error) {
        console.error("Forgot password email error:", {
            code: error.code,
            responseCode: error.responseCode,
            message: error.message || String(error),
        });

        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;

        await user.save();

        let clientMessage = "Email could not be sent. Please check SMTP configuration or try again later.";
        if (error.code === "SMTP_NOT_CONFIGURED") {
            clientMessage = "Email service is not configured on the server. Please set valid SMTP_HOST, SMTP_PORT, EMAIL_USERNAME, and EMAIL_PASS environment variables.";
        } else if (error.code === "EAUTH" || error.responseCode === 535) {
            clientMessage = "Email could not be sent: SMTP authentication failed. Please check EMAIL_USERNAME and EMAIL_PASS (or App Password).";
        } else if (["ETIMEDOUT", "ECONNREFUSED", "ESOCKET", "ENOTFOUND"].includes(error.code)) {
            clientMessage = "Email could not be sent: Unable to reach the SMTP server. Please check SMTP_HOST, SMTP_PORT, and SMTP_SECURE.";
        }

        return next(new CustomError(clientMessage, 500));
    }
});


const resetpassword = asyncErrorWrapper(async (req, res, next) => {
    const newPassword = req.body.newPassword || req.body.password;
    const rawToken = req.query.resetPasswordToken;
    const resetPasswordToken = typeof rawToken === "string" ? rawToken.trim() : "";

    if (!resetPasswordToken) {
        return next(new CustomError("Please provide a valid token", 400));
    }

    if (!newPassword || typeof newPassword !== "string" || newPassword.length < 6) {
        return next(new CustomError("Please provide a password with at least 6 characters", 400));
    }

    const user = await User.findOne({
        resetPasswordToken: resetPasswordToken,
        resetPasswordExpire: { $gt: Date.now() }
    });

    if (!user) {
        return next(new CustomError("Invalid token or Session Expired", 400));
    }

    user.password = newPassword;

    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    await user.save();

    return res.status(200).json({
        success: true,
        message: "Reset Password access successfull"
    });
});


module.exports ={
    register,
    login,
    resetpassword,
    forgotpassword,
    getPrivateData
}