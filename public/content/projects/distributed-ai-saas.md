# Distributed AI Code Generation SaaS

This project is a multi-tenant Software as a Service (SaaS) platform that leverages LLMs to generate, test, and deploy code snippets dynamically.

## 🏗️ Architecture Overview

The system is designed around a microservices architecture using Spring Boot, communicating via REST and asynchronous events.

- **API Gateway**: Spring Cloud Gateway for routing, rate limiting, and authentication.
- **Auth Service**: JWT-based authentication integrated with OAuth2.
- **Core Engine**: The primary Spring Boot service handling prompt processing and context assembly.
- **AI Integration**: Spring AI to communicate with external LLM providers (OpenAI, Anthropic).
- **Execution Sandbox**: A containerized environment to safely execute and test generated code.
- **Database**: PostgreSQL for persistent user and project data; Redis for caching frequent prompts and session states.

## 🚀 Key Challenges & Solutions

### 1. Context Window Management
**Challenge**: Users often submitted massive codebases for context, exceeding token limits and slowing down response times.
**Solution**: Implemented a chunking and embedding strategy using a Vector Database (pgvector). When a user provides context, we convert it to embeddings and only inject the most semantically relevant snippets into the prompt.

### 2. Sandbox Security
**Challenge**: Executing untrusted, AI-generated code securely.
**Solution**: Built an isolated execution environment using Kubernetes Jobs. Each execution spins up a lightweight ephemeral pod with no network access, runs the code, captures the stdout/stderr, and terminates immediately.

## 📈 Impact
- Scaled to handle **1,000+ daily concurrent requests**.
- Maintained a sub-second response time for cached prompts via Redis.
- Automated code generation saves developers an average of **30% boilerplate typing time**.

```javascript
// Sample integration snippet
const response = await fetch('https://api.example.com/v1/generate', {
  method: 'POST',
  headers: { 'Authorization': `Bearer ${token}` },
  body: JSON.stringify({ prompt: "Create a Spring Boot controller for User CRUD" })
});
```

*This is a placeholder case study. You can edit this file in `public/content/projects/distributed-ai-saas.md`.*
