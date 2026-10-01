import { TechDrop } from '@/types';

export const TECH_DROPS: TechDrop[] = [
  {
    id: 'drop-1',
    dayNumber: 1,
    title: 'What is an API & How Does HTTP Work Under the Hood?',
    subtitle: 'Client-Server Contracts, Headers, and Request Lifecycles',
    shortExplanation: 'An Application Programming Interface (API) is a formal contract allowing two isolated software systems to exchange structured data over defined protocols.',
    deepDive: 'When your browser requests data from an API, it initiates a TCP handshake (and TLS negotiation over port 443), sends an HTTP request frame (Method, URI, Headers, Body), and awaits an HTTP response with a status code (200 OK, 404 Not Found, 500 Internal Server Error). Modern REST APIs transmit serialized JSON payloads, while high-throughput microservices utilize binary gRPC buffers over HTTP/2.',
    practicalSnippet: `# Test an API endpoint directly from terminal with timing breakdown
curl -w "\\nLookup: %{time_namelookup}s | Connect: %{time_connect}s | Total: %{time_total}s\\n" \\
     -s -o /dev/null -H "Accept: application/json" https://api.github.com/zen`,
    tags: ['APIs', 'Networking', 'HTTP', 'CSE306'],
    difficulty: 'Beginner'
  },
  {
    id: 'drop-2',
    dayNumber: 2,
    title: 'What is an LLM (Large Language Model)?',
    subtitle: 'Next-Token Prediction, Attention Mechanism & Parameter Weights',
    shortExplanation: 'An LLM is a deep neural network trained on vast text corpora that predicts the probability distribution of the subsequent token in a sequence.',
    deepDive: 'At its core lies the Transformer architecture (Vaswani et al., 2017) using Self-Attention. Attention calculates dot-product similarity between Query and Key vectors across multi-head projections, allowing the model to attend to relevant context regardless of token distance in the input prompt. Weights represent learned statistical patterns of human thought and syntax.',
    practicalSnippet: `// Concept of token probabilities
const context = "Discipline is greater than ";
// Softmax over vocabulary selects highest probability completion:
// P("motivation" | context) = 0.94`,
    tags: ['AI', 'Transformers', 'Deep Learning'],
    difficulty: 'Intermediate'
  },
  {
    id: 'drop-3',
    dayNumber: 3,
    title: 'What is RAG (Retrieval-Augmented Generation)?',
    subtitle: 'Grounding AI with Private Knowledge and Overcoming Hallucinations',
    shortExplanation: 'RAG bridges frozen model weights with real-time private documentation by retrieving relevant chunks and injecting them into the model prompt before generation.',
    deepDive: 'Standard LLMs cannot know your private company database or events that occurred after their training cutoff. RAG ingests documents, splits them into semantic chunks, converts them to high-dimensional embeddings via an encoder, stores them in a vector database, and at query time retrieves the top-K closest chunks via cosine similarity to populate the system prompt.',
    practicalSnippet: `# Python pseudo-pipeline for RAG:
query_vector = embed_model.encode(user_question)
relevant_docs = vector_db.query(vector=query_vector, top_k=3)
augmented_prompt = f"Context: {relevant_docs}\\nQuestion: {user_question}"
response = llm.generate(augmented_prompt)`,
    tags: ['AI', 'RAG', 'Vector Search'],
    difficulty: 'Intermediate'
  },
  {
    id: 'drop-4',
    dayNumber: 4,
    title: 'What is Docker & OS-Level Containerization?',
    subtitle: 'cgroups, namespaces, and the "Works on My Machine" Cure',
    shortExplanation: 'Docker packages an application and its entire runtime dependencies into an immutable image that runs identically on any Linux host.',
    deepDive: 'Unlike full virtual machines (CSE423) that emulate hardware and run independent guest operating systems with heavy hypervisors, Docker containers share the host Linux kernel. They achieve process isolation using kernel Namespaces (PID, Mount, Net, IPC) and enforce CPU/RAM resource limits using Control Groups (cgroups).',
    practicalSnippet: `# Minimal production multi-stage Dockerfile for Next.js
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
CMD ["npm", "start"]`,
    tags: ['Docker', 'DevOps', 'Cloud', 'CSE423'],
    difficulty: 'Intermediate'
  },
  {
    id: 'drop-5',
    dayNumber: 5,
    title: 'What is Redis & In-Memory Caching Architecture?',
    subtitle: 'Sub-millisecond latency, Data Structures, and Cache-Aside Pattern',
    shortExplanation: 'Redis is an in-memory key-value data store used as a low-latency database, caching layer, and message broker.',
    deepDive: 'Disk I/O is orders of magnitude slower than RAM (nanoseconds vs milliseconds). In the Cache-Aside pattern, application services query Redis first. On cache hit, data returns in sub-millisecond time. On cache miss, data is read from primary PostgreSQL/MySQL, written into Redis with a Time-To-Live (TTL), and returned to client.',
    practicalSnippet: `# Essential Redis commands in CLI:
SET user:92:streak "7" EX 86400  # Sets key with 24-hour expiration
INCR user:92:streak               # Atomic increment
GET user:92:streak                # Returns "8"`,
    tags: ['Redis', 'Caching', 'System Design', 'Databases'],
    difficulty: 'Intermediate'
  }
];
