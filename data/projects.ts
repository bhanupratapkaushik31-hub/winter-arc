import { ProjectItem } from '@/types';

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-1',
    level: 1,
    title: 'High-Performance In-Memory Key-Value Store in C++',
    problem: 'Standard database queries have millisecond network and disk latency. Build an ultra-fast, multi-threaded in-memory LRU key-value cache engine directly in C++.',
    technology: ['C++17', 'STL', 'Pthreads', 'Hash Tables', 'Doubly Linked List'],
    status: 'in_progress',
    githubUrl: 'https://github.com/winterarc/cpp-lru-engine',
    liveDemoUrl: '',
    documentation: 'Implements O(1) get and put operations combining std::unordered_map with custom doubly linked list for eviction. Thread-safe using fine-grained mutex locks.',
    whatILearned: 'Memory allocation patterns, cache eviction trade-offs, and lock contention reduction.',
    builtByMeTransparency: {
      wroteMyselfPct: 90,
      aiAssistancePct: 10,
      understandingLevel: 'full',
      notes: 'Wrote all core linked list and hash map logic manually. Used AI only to verify edge-case race conditions in multi-threaded test harness.'
    }
  },
  {
    id: 'proj-2',
    level: 2,
    title: 'Distributed Real-Time Packet Sniffer & Traffic Analyzer',
    problem: 'System administrators need lightweight, low-overhead monitoring of packet headers, TCP flag anomalies, and subnet bandwidth saturation.',
    technology: ['C++', 'Raw Sockets', 'Next.js', 'WebSockets', 'Tailwind CSS', 'CSE306'],
    status: 'planned',
    githubUrl: '',
    liveDemoUrl: '',
    documentation: 'Backend daemon captures raw network packets via libpcap, parses Ethernet/IP/TCP headers, and streams structured metrics over WebSocket to a Next.js live telemetry dashboard.',
    whatILearned: 'Low-level network socket programming, IP checksum verification, and high-frequency WebSocket streaming.',
    builtByMeTransparency: {
      wroteMyselfPct: 80,
      aiAssistancePct: 20,
      understandingLevel: 'full',
      notes: 'Architected protocol parser myself based on CSE306 syllabus. AI assisted with WebSocket serialization.'
    }
  },
  {
    id: 'proj-3',
    level: 3,
    title: 'Autonomous Local RAG Knowledge Engine & Vector Indexer',
    problem: 'Enterprises cannot upload proprietary codebases or private PDFs to public cloud LLMs due to data sovereignty and compliance restrictions.',
    technology: ['Next.js', 'TypeScript', 'Docker', 'PostgreSQL (pgvector)', 'Ollama / Local LLM', 'Tailwind CSS', 'CSE423'],
    status: 'planned',
    githubUrl: '',
    liveDemoUrl: '',
    documentation: 'End-to-end self-hosted privacy-first document ingestion and semantic search engine. Containerized with Docker Compose, utilizes HNSW index in pgvector, and generates grounded streaming answers.',
    whatILearned: 'Vector indexing mathematics, chunking heuristics, Docker multi-container deployment, and cloud migration architecture.',
    builtByMeTransparency: {
      wroteMyselfPct: 75,
      aiAssistancePct: 25,
      understandingLevel: 'full',
      notes: 'All vector query logic and database schemas engineered manually. AI assisted with high-throughput PDF parsing scripts.'
    }
  }
];
