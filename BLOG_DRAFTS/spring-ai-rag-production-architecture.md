# How to Build Production RAG With Spring AI and Java

> **Last Updated:** December 2026  
> **Target Keyword:** how to build production RAG with Spring AI and Java  
> **Author:** TechOrcas Engineering Studio (`https://techorcas.com/about`)  
> **Recommended Internal Links:** [Spring AI & Enterprise RAG Development](/services/ai-powered-business-automation) · [Database Architecture & pgvector](/services/database-design-and-development) · [Enterprise RAG Blueprint](/portfolio/spring-ai-rag-workflow-accelerator)

---

## Key Takeaways (TL;DR)

- **Spring AI + PostgreSQL (`pgvector`)** eliminates extra infrastructure hops by storing relational permissions, audit logs, and dense vector embeddings in one ACID database.
- **Metadata pre-filtering before vector search** enforces strict tenant and role-based access control so employees never retrieve restricted documents.
- **Structured `QuestionAnswerAdvisor` & `BeanOutputConverter`** force Java-typed JSON responses paired with verifiable source citations and low-similarity fallbacks.
- **Deterministic tool-calling guardrails** separate AI suggestions from write operations using human approval checkpoints before mutating ERP or billing state.

---

## Why Use Spring AI Instead of Stitching Python Scripts Into Java Backends?

Building production Retrieval-Augmented Generation (RAG) directly inside Java and Spring Boot keeps security filters, database transactions, and LLM orchestration in one typed codebase. Organizations avoid fragile cross-service HTTP wrappers while reusing existing Spring Security roles, PostgreSQL connection pools, and observability telemetry across enterprise workflows.

Most enterprise backends already run on Java and Spring Boot for inventory, CRM, and billing workloads. Introducing an unauthenticated sidecar microservice just to call an embedding model often fragments access control and doubles deployment complexity. With **Spring AI**, Java teams inject `ChatClient`, `VectorStore`, and typed `@Tool` beans directly alongside transactional `@Service` layers.

| Architecture Option | Access Control & Transactions | Operational Footprint | Fit for Java Enterprise Teams |
| :--- | :--- | :--- | :--- |
| **Separate Python FastAPI Sidecar + Pinecone** | Must duplicate JWT/RBAC claims and sync deletes externally | Two runtimes, separate CI/CD, cross-service network latency | Adds operational overhead when core business data stays in Spring Boot |
| **Spring AI + PostgreSQL `pgvector`** | Native Spring Security pre-filters and ACID transactions in one DB | Single JVM service and single PostgreSQL cluster | Best default for security-critical SaaS, CRM, and ERP RAG automation |

---

## How Does a Production Spring AI RAG Ingestion Pipeline Work?

A reliable ingestion pipeline cleans raw PDFs and Markdown files, splits text along semantic section headings rather than arbitrary byte offsets, enriches chunks with tenant and document-permission metadata, generates embeddings in batches, and stores content hashes so unchanged files never incur duplicate embedding API charges.

```java
package com.techorcas.ai.rag;

import org.springframework.ai.document.Document;
import org.springframework.ai.reader.tika.TikaDocumentReader;
import org.springframework.ai.transformer.splitter.TokenTextSplitter;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.HexFormat;
import java.util.List;
import java.util.Map;

@Service
public class EnterpriseDocumentIngestionService {

    private final VectorStore vectorStore;
    private final DocumentChecksumRepository checksumRepository;

    public EnterpriseDocumentIngestionService(
            VectorStore vectorStore,
            DocumentChecksumRepository checksumRepository) {
        this.vectorStore = vectorStore;
        this.checksumRepository = checksumRepository;
    }

    public IngestionResult ingestDocument(
            Resource resource,
            String tenantId,
            String department,
            String classification) throws Exception {

        byte[] rawBytes = resource.getInputStream().readAllBytes();
        String sha256 = HexFormat.of().formatHex(
                MessageDigest.getInstance("SHA-256").digest(rawBytes));

        if (checksumRepository.existsByTenantIdAndChecksum(tenantId, sha256)) {
            return IngestionResult.skipped("Unchanged document checksum: " + sha256);
        }

        TikaDocumentReader reader = new TikaDocumentReader(resource);
        List<Document> rawDocs = reader.get();

        TokenTextSplitter splitter = new TokenTextSplitter(
                450,  // defaultChunkSizeTokens
                120,  // minChunkSizeChars
                20,   // minChunkLengthToEmbed
                5000, // maxNumChunks
                true  // keepSeparator
        );

        List<Document> chunks = splitter.apply(rawDocs);
        for (int i = 0; i < chunks.size(); i++) {
            Map<String, Object> metadata = chunks.get(i).getMetadata();
            metadata.put("tenant_id", tenantId);
            metadata.put("department", department);
            metadata.put("classification", classification);
            metadata.put("chunk_index", i);
            metadata.put("source_file", resource.getFilename());
            metadata.put("checksum", sha256);
        }

        vectorStore.add(chunks);
        checksumRepository.save(tenantId, resource.getFilename(), sha256, chunks.size());
        return IngestionResult.indexed(chunks.size());
    }
}
```

### Chunk Sizing & Metadata Hygiene Rules

1. **Keep chunk windows between 350 and 550 tokens:** Oversized chunks dilute cosine similarity scores; tiny chunks sever qualifying clauses from policy headers.
2. **Always store `tenant_id` and `classification` as top-level metadata keys:** Never rely on post-retrieval filtering in Java loops—filtering inside SQL/HNSW guarantees Top-K slots aren't wasted on unauthorized records.
3. **Deduplicate via SHA-256 content hashes:** Re-uploading an unchanged handbook should immediately skip re-embedding and delete orphaned previous chunks only after the new batch commits.

If your existing data spans legacy SQL tables or complex ERPs, explore our [Database Design & Development](/services/database-design-and-development) practice for `pgvector` HNSW index tuning.

---

## How Do You Enforce Tenant Isolation and Grounded Citations at Query Time?

Tenant-safe retrieval passes a deterministic Spring AI filter expression derived from the verified JWT security context—never raw client query parameters—alongside strict similarity thresholds. Prompts instruct the model to answer exclusively from retrieved context chunks, returning explicit source filenames and refusing cleanly when confidence falls short.

```java
package com.techorcas.ai.rag;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.document.Document;
import org.springframework.ai.vectorstore.SearchRequest;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.ai.vectorstore.filter.FilterExpressionBuilder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class GroundedRagQueryService {

    private final VectorStore vectorStore;
    private final ChatClient chatClient;

    public GroundedRagQueryService(VectorStore vectorStore, ChatClient.Builder builder) {
        this.vectorStore = vectorStore;
        this.chatClient = builder.build();
    }

    public RagAnswerResponse askQuestion(
            String question,
            String verifiedTenantId,
            List<String> allowedDepartments) {

        FilterExpressionBuilder b = new FilterExpressionBuilder();
        var accessFilter = b.and(
                b.eq("tenant_id", verifiedTenantId),
                b.in("department", allowedDepartments.toArray())
        ).build();

        List<Document> matches = vectorStore.similaritySearch(
                SearchRequest.builder()
                        .query(question)
                        .topK(6)
                        .similarityThreshold(0.74)
                        .filterExpression(accessFilter)
                        .build()
        );

        if (matches == null || matches.isEmpty()) {
            return new RagAnswerResponse(
                    "Insufficient verified documentation found in your permitted knowledge base.",
                    List.of(),
                    false
            );
        }

        String contextBlock = matches.stream()
                .map(doc -> "[Source: " + doc.getMetadata().get("source_file")
                        + " | Chunk " + doc.getMetadata().get("chunk_index") + "]\n"
                        + doc.getText())
                .collect(Collectors.joining("\n\n---\n\n"));

        StructuredGroundedOutput output = chatClient.prompt()
                .system("""
                        You are a strict enterprise engineering assistant.
                        Answer ONLY using facts explicitly stated in the CONTEXT below.
                        Cite source filenames in every factual statement.
                        If the answer is absent, set grounded=false and explain the gap cleanly.
                        """)
                .user("CONTEXT:\n" + contextBlock + "\n\nQUESTION:\n" + question)
                .call()
                .entity(StructuredGroundedOutput.class);

        List<String> sources = matches.stream()
                .map(d -> String.valueOf(d.getMetadata().get("source_file")))
                .distinct()
                .toList();

        return new RagAnswerResponse(output.answer(), sources, output.grounded());
    }
}
```

### Why `similarityThreshold(0.74)` Prevents Confident Hallucinations

Without a similarity floor, vector search always returns `topK` results—even when a user asks about catering menus inside an IT security manual. Setting an explicit floor (`0.72`–`0.78` depending on your embedding model) lets Spring Boot short-circuit with an honest fallback before the LLM spends tokens trying to invent connections.

---

## How Should Java Teams Guard Tool Calling and Production Cost?

Production AI workflows should restrict autonomous LLM tools to read-only lookups or draft-state mutations, requiring deterministic bean validation and explicit human confirmation before issuing refunds, approvals, or external emails. Combining Spring Cache on repeated FAQ hashes with latency/token audit logs keeps monthly inference bills predictable under real load.

### Production Readiness Guardrail Matrix

| Risk Area | Common Prototype Mistake | TechOrcas Production Pattern |
| :--- | :--- | :--- |
| **Access Leakage** | Global shared vector index without filters | Server-injected `tenant_id` + department `FilterExpression` from Spring Security |
| **Hallucination** | Generic chat prompt with zero similarity threshold | Top-K threshold + `entity(StructuredGroundedOutput.class)` + inline citation check |
| **Unsafe Actions** | Allowing LLM tools to execute SQL `DELETE` / payments | Two-step proposal queue: AI drafts payload, human approves inside UI |
| **Runaway Cost** | Re-embedding identical files and uncached FAQ traffic | SHA-256 ingestion deduplication + Redis/Caffeine normalized query caching |

At [TechOrcas](/about), our engineers use these exact Spring Boot and Spring AI guardrails when implementing [AI-Powered Business Automation](/services/ai-powered-business-automation) and [Custom CRM & ERP Systems](/services/crm-and-erp-development) for operations, logistics, and B2B SaaS teams.

---

## Frequently Asked Questions

### Can Spring AI work with PostgreSQL instead of dedicated vector SaaS databases?
Yes. `spring-ai-starter-vector-store-pgvector` integrates natively with PostgreSQL `pgvector` HNSW indexes, letting you join relational metadata, foreign-key constraints, and vector embeddings inside a single managed Postgres instance without syncing third-party cloud indices.

### How fast does a typical Spring AI RAG query respond in production?
With pre-warmed database connection pools, indexed metadata pre-filters, and top-6 compact chunk retrieval, vector lookup completes in 15–45 milliseconds while streaming the first LLM response token within 400–800 milliseconds depending on provider throughput.

### What next steps should we take before launching an enterprise RAG assistant?
Start by auditing document cleanliness, mapping department visibility boundaries, and testing recall on 30 real employee questions. Need an architectural review or production build? [Contact TechOrcas Engineering Studio](/contact) in Surat, Gujarat to scope your Spring AI roadmap.
