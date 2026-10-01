import { UniversitySubject } from '@/types';

export const UNIVERSITY_SYLLABI: UniversitySubject[] = [
  {
    code: 'CSE202',
    name: 'Object Oriented Programming (C++)',
    description: 'Object-oriented programming paradigm, memory management, templates and STL in modern C++.',
    creditHours: 4,
    priorityScore: 9,
    units: [
      {
        unitNumber: 1,
        title: 'C++ Foundations & Abstraction',
        topics: [
          { id: 'cse202-u1-1', title: 'C++ Syntax, Control Flow, and Standard I/O', completed: true },
          { id: 'cse202-u1-2', title: 'Classes, Objects, and Access Specifiers', completed: true },
          { id: 'cse202-u1-3', title: 'Inline Functions, Default Arguments, and Overloading', completed: false },
          { id: 'cse202-u1-4', title: 'Friend Functions and Friend Classes', completed: false },
          { id: 'cse202-u1-5', title: 'Passing by Reference vs Value vs Const References', completed: false },
        ]
      },
      {
        unitNumber: 2,
        title: 'Memory, Pointers & Recursion',
        topics: [
          { id: 'cse202-u2-1', title: 'Pointer Arithmetic, Double Pointers, and Arrays', completed: false },
          { id: 'cse202-u2-2', title: 'Dynamic Memory Allocation (new / delete / delete[])', completed: false },
          { id: 'cse202-u2-3', title: 'Recursion Mechanisms and Call Stack Dynamics', completed: false },
          { id: 'cse202-u2-4', title: 'C-Strings vs std::string and Memory Layout', completed: false },
          { id: 'cse202-u2-5', title: 'File Operations (ifstream, ofstream, fstream)', completed: false },
        ]
      },
      {
        unitNumber: 3,
        title: 'Constructors, Destructors & Operator Overloading',
        topics: [
          { id: 'cse202-u3-1', title: 'Default, Parameterized, and Copy Constructors', completed: false },
          { id: 'cse202-u3-2', title: 'Deep Copy vs Shallow Copy & Rule of Three', completed: false },
          { id: 'cse202-u3-3', title: 'Unary and Binary Operator Overloading', completed: false },
          { id: 'cse202-u3-4', title: 'Stream Insertion (<<) and Extraction (>>) Overloading', completed: false },
          { id: 'cse202-u3-5', title: 'Type Conversions: Basic to Class and Class to Class', completed: false },
        ]
      },
      {
        unitNumber: 4,
        title: 'Inheritance & Polymorphism',
        topics: [
          { id: 'cse202-u4-1', title: 'Single, Multilevel, Multiple, and Hierarchical Inheritance', completed: false },
          { id: 'cse202-u4-2', title: 'Ambiguity Resolution & Virtual Base Classes (Diamond Problem)', completed: false },
          { id: 'cse202-u4-3', title: 'Compile-Time vs Run-Time Polymorphism (vptr & vtable)', completed: false },
          { id: 'cse202-u4-4', title: 'Virtual Functions, Pure Virtual Functions & Abstract Classes', completed: false },
          { id: 'cse202-u4-5', title: 'Virtual Destructors and Safe Upcasting/Downcasting', completed: false },
        ]
      },
      {
        unitNumber: 5,
        title: 'Exception Handling & Generics',
        topics: [
          { id: 'cse202-u5-1', title: 'Exception Handling Model: try, catch, throw', completed: false },
          { id: 'cse202-u5-2', title: 'Custom Exception Classes and Standard Exceptions', completed: false },
          { id: 'cse202-u5-3', title: 'Function Templates and Template Specialization', completed: false },
          { id: 'cse202-u5-4', title: 'Class Templates and Non-type Template Parameters', completed: false },
        ]
      },
      {
        unitNumber: 6,
        title: 'Standard Template Library (STL)',
        topics: [
          { id: 'cse202-u6-1', title: 'Sequence Containers (vector, list, deque, array)', completed: false },
          { id: 'cse202-u6-2', title: 'Associative Containers (set, multiset, map, multimap)', completed: false },
          { id: 'cse202-u6-3', title: 'Unordered Containers (unordered_map, unordered_set)', completed: false },
          { id: 'cse202-u6-4', title: 'STL Iterators and Common Algorithms (sort, lower_bound, etc.)', completed: false },
        ]
      }
    ]
  },
  {
    code: 'CSE205',
    name: 'Data Structures and Algorithms',
    description: 'Algorithmic efficiency, linear data structures, tree hierarchies, heaps, and graph algorithms.',
    creditHours: 4,
    priorityScore: 10,
    units: [
      {
        unitNumber: 1,
        title: 'Complexity, Arrays, Searching & Sorting',
        topics: [
          { id: 'cse205-u1-1', title: 'Asymptotic Analysis: Big-O, Omega, Theta & Master Theorem', completed: true },
          { id: 'cse205-u1-2', title: 'Arrays: Memory Representation, Multi-dimensional Arrays & Offsets', completed: true },
          { id: 'cse205-u1-3', title: 'Linear Search & Binary Search with Bounds', completed: false },
          { id: 'cse205-u1-4', title: 'Elementary Sorts: Bubble, Selection, and Insertion Sort', completed: false },
        ]
      },
      {
        unitNumber: 2,
        title: 'Linked Lists',
        topics: [
          { id: 'cse205-u2-1', title: 'Singly Linked List: Insertion, Deletion, Traversal', completed: false },
          { id: 'cse205-u2-2', title: 'Doubly Linked List and Circular Linked List', completed: false },
          { id: 'cse205-u2-3', title: 'Fast & Slow Pointers (Floyd Cycle Detection)', completed: false },
          { id: 'cse205-u2-4', title: 'Reversal, Palindrome Checking & Merge Operations', completed: false },
        ]
      },
      {
        unitNumber: 3,
        title: 'Stacks, Queues, Priority Queues & Deques',
        topics: [
          { id: 'cse205-u3-1', title: 'Stack Implementation: Array and Linked List Backed', completed: false },
          { id: 'cse205-u3-2', title: 'Stack Applications: Infix to Postfix & Balanced Parentheses', completed: false },
          { id: 'cse205-u3-3', title: 'Monotonic Stack for Next Greater Element', completed: false },
          { id: 'cse205-u3-4', title: 'Linear Queue, Circular Queue, and Double-Ended Queue (Deque)', completed: false },
          { id: 'cse205-u3-5', title: 'Priority Queue Concept and Min/Max Priority Behaviors', completed: false },
        ]
      },
      {
        unitNumber: 4,
        title: 'Recursion, Trees, BST & Divide-and-Conquer Sorts',
        topics: [
          { id: 'cse205-u4-1', title: 'Recursion Tree Modeling and Backtracking Basics', completed: false },
          { id: 'cse205-u4-2', title: 'Merge Sort: Inversion Count & Stability Analysis', completed: false },
          { id: 'cse205-u4-3', title: 'Quick Sort: Hoare vs Lomuto Partitioning & Pivot Selection', completed: false },
          { id: 'cse205-u4-4', title: 'Binary Trees: Preorder, Inorder, Postorder & Level Order', completed: false },
          { id: 'cse205-u4-5', title: 'Binary Search Tree (BST): Insert, Search, Delete, LCA', completed: false },
        ]
      },
      {
        unitNumber: 5,
        title: 'Heaps & Hashing',
        topics: [
          { id: 'cse205-u5-1', title: 'Binary Heap Properties: Array Representation & Heapify', completed: false },
          { id: 'cse205-u5-2', title: 'Heap Sort: Building Heap in O(N) & Extraction', completed: false },
          { id: 'cse205-u5-3', title: 'Hash Functions, Direct Addressing, and Load Factor', completed: false },
          { id: 'cse205-u5-4', title: 'Collision Resolution: Chaining, Linear Probing, Quadratic, Double Hashing', completed: false },
        ]
      },
      {
        unitNumber: 6,
        title: 'Graphs & Shortest Path Algorithms',
        topics: [
          { id: 'cse205-u6-1', title: 'Graph Representations: Adjacency Matrix and Adjacency List', completed: false },
          { id: 'cse205-u6-2', title: 'Breadth-First Search (BFS) & Shortest Path in Unweighted Graph', completed: false },
          { id: 'cse205-u6-3', title: 'Depth-First Search (DFS), Cycle Detection & Topological Sort', completed: false },
          { id: 'cse205-u6-4', title: 'Dijkstra Single-Source Shortest Path (Greedy with Priority Queue)', completed: false },
          { id: 'cse205-u6-5', title: 'Bellman-Ford Algorithm (Negative Cycle Detection)', completed: false },
          { id: 'cse205-u6-6', title: 'Floyd-Warshall All-Pairs Shortest Path (Dynamic Programming)', completed: false },
        ]
      }
    ]
  },
  {
    code: 'CSE306',
    name: 'Computer Networks',
    description: 'Protocol architecture, OSI/TCP-IP models, physical/data link, routing, transport and application layers.',
    creditHours: 3,
    priorityScore: 7,
    units: [
      {
        unitNumber: 1,
        title: 'Foundations & Physical / Data Link Layer',
        topics: [
          { id: 'cse306-u1-1', title: 'OSI Reference Model vs TCP/IP Protocol Stack', completed: false },
          { id: 'cse306-u1-2', title: 'Physical Layer: Transmission Media, Bandwidth, and Latency', completed: false },
          { id: 'cse306-u1-3', title: 'Data Link Layer Framing, Error Detection (Parity, Checksum)', completed: false },
          { id: 'cse306-u1-4', title: 'Cyclic Redundancy Check (CRC) and Hamming Code Correction', completed: false },
        ]
      },
      {
        unitNumber: 2,
        title: 'Medium Access & Local Area Networks',
        topics: [
          { id: 'cse306-u2-1', title: 'Random Access: Pure ALOHA and Slotted ALOHA Protocols', completed: false },
          { id: 'cse306-u2-2', title: 'CSMA, CSMA/CD (Ethernet) & CSMA/CA (Wireless)', completed: false },
          { id: 'cse306-u2-3', title: 'Ethernet Standards, MAC Addressing, and Frame Format', completed: false },
          { id: 'cse306-u2-4', title: 'Wireless Networks (IEEE 802.11 Architecture & Handshake)', completed: false },
        ]
      },
      {
        unitNumber: 3,
        title: 'Network Layer & IP Addressing',
        topics: [
          { id: 'cse306-u3-1', title: 'IPv4 Header Format, Classful vs Classless Addressing (CIDR)', completed: false },
          { id: 'cse306-u3-2', title: 'Subnetting, Supernetting, and Variable Length Subnet Masking (VLSM)', completed: false },
          { id: 'cse306-u3-3', title: 'IPv6 Addressing, Header Improvements & Migration Strategies', completed: false },
          { id: 'cse306-u3-4', title: 'Network Address Translation (NAT) & Private IP Spaces', completed: false },
        ]
      },
      {
        unitNumber: 4,
        title: 'Routing Protocols & Congestion Management',
        topics: [
          { id: 'cse306-u4-1', title: 'Distance Vector Routing (RIP) and Count-to-Infinity Problem', completed: false },
          { id: 'cse306-u4-2', title: 'Link State Routing (OSPF) & Dijkstra Algorithm Application', completed: false },
          { id: 'cse306-u4-3', title: 'BGP (Border Gateway Protocol) and Path Vector Principles', completed: false },
        ]
      },
      {
        unitNumber: 5,
        title: 'Transport Layer Protocols',
        topics: [
          { id: 'cse306-u5-1', title: 'UDP: Connectionless Best-Effort Datagram Delivery', completed: false },
          { id: 'cse306-u5-2', title: 'TCP: Three-Way Handshake, Connection Termination & Flags', completed: false },
          { id: 'cse306-u5-3', title: 'TCP Flow Control (Sliding Window Protocol)', completed: false },
          { id: 'cse306-u5-4', title: 'TCP Congestion Control (Slow Start, Congestion Avoidance, Fast Retransmit)', completed: false },
        ]
      },
      {
        unitNumber: 6,
        title: 'Application Layer Services',
        topics: [
          { id: 'cse306-u6-1', title: 'Domain Name System (DNS): Hierarchical Resolution & Record Types', completed: false },
          { id: 'cse306-u6-2', title: 'HTTP/HTTPS Protocols, Headers, Status Codes & TLS Handshake', completed: false },
          { id: 'cse306-u6-3', title: 'File Transfer Protocol (FTP) and Email Protocols (SMTP, POP3, IMAP)', completed: false },
        ]
      }
    ]
  },
  {
    code: 'CSE423',
    name: 'Virtualization and Cloud Computing',
    description: 'Cloud architectures, hypervisors, AWS compute, storage, databases, and distributed infrastructure.',
    creditHours: 3,
    priorityScore: 7,
    units: [
      {
        unitNumber: 1,
        title: 'Virtualization & Distributed Foundations',
        topics: [
          { id: 'cse423-u1-1', title: 'Evolution of Distributed Computing and Grid Computing', completed: false },
          { id: 'cse423-u1-2', title: 'Virtualization Mechanics: Type-1 (Bare Metal) vs Type-2 Hypervisors', completed: false },
          { id: 'cse423-u1-3', title: 'CPU, Memory, and I/O Virtualization Techniques', completed: false },
          { id: 'cse423-u1-4', title: 'Containerization vs Hardware Virtualization (Docker Core)', completed: false },
        ]
      },
      {
        unitNumber: 2,
        title: 'Cloud Computing Models & Economics',
        topics: [
          { id: 'cse423-u2-1', title: 'NIST Cloud Definition: Essential Characteristics and Service Models (IaaS, PaaS, SaaS)', completed: false },
          { id: 'cse423-u2-2', title: 'Deployment Models: Public, Private, Hybrid, and Community Cloud', completed: false },
          { id: 'cse423-u2-3', title: 'Cloud Economics: CapEx vs OpEx, TCO, and Shared Responsibility Model', completed: false },
          { id: 'cse423-u2-4', title: 'Cloud Migration Strategies (The 6 Rs: Rehost, Replatform, Refactor, etc.)', completed: false },
        ]
      },
      {
        unitNumber: 3,
        title: 'AWS Cloud Architecture & Compute Services',
        topics: [
          { id: 'cse423-u3-1', title: 'AWS Global Infrastructure: Regions, Availability Zones, Edge Locations', completed: false },
          { id: 'cse423-u3-2', title: 'Amazon Elastic Compute Cloud (EC2): Instance Types, AMIs & Lifecycle', completed: false },
          { id: 'cse423-u3-3', title: 'AWS Elastic Load Balancing (ALB, NLB) and Auto Scaling Groups', completed: false },
          { id: 'cse423-u3-4', title: 'Serverless Compute with AWS Lambda and EventBridge', completed: false },
        ]
      },
      {
        unitNumber: 4,
        title: 'Cloud Storage & Database Services',
        topics: [
          { id: 'cse423-u4-1', title: 'Amazon Simple Storage Service (S3): Storage Classes, Buckets & Lifecycle Rules', completed: false },
          { id: 'cse423-u4-2', title: 'Elastic Block Store (EBS) vs Elastic File System (EFS)', completed: false },
          { id: 'cse423-u4-3', title: 'Managed Relational Databases: Amazon RDS Multi-AZ & Aurora', completed: false },
          { id: 'cse423-u4-4', title: 'NoSQL on AWS: Amazon DynamoDB Partitioning & Indexes', completed: false },
          { id: 'cse423-u4-5', title: 'Data Warehousing: Amazon Redshift Columnar Storage Architecture', completed: false },
        ]
      },
      {
        unitNumber: 5,
        title: 'Cloud Security, Networking & Identity',
        topics: [
          { id: 'cse423-u5-1', title: 'AWS Identity & Access Management (IAM): Users, Groups, Roles, Policies', completed: false },
          { id: 'cse423-u5-2', title: 'Amazon VPC: Subnets, Route Tables, Internet Gateway & NAT Gateways', completed: false },
          { id: 'cse423-u5-3', title: 'Security Groups vs Network Access Control Lists (NACLs)', completed: false },
        ]
      }
    ]
  },
  {
    code: 'INT335',
    name: 'Design Thinking',
    description: 'Human-centric innovation, empathy mapping, ideation, SCAMPER, wireframing, and MVP validation.',
    creditHours: 2,
    priorityScore: 6,
    units: [
      {
        unitNumber: 1,
        title: 'Creativity, Learning & The Empathy Phase',
        topics: [
          { id: 'int335-u1-1', title: 'Creativity Barriers and Divergent vs Convergent Thinking', completed: false },
          { id: 'int335-u1-2', title: 'Design Thinking 5-Stage Framework (Stanford d.school)', completed: false },
          { id: 'int335-u1-3', title: 'Empathy Mapping: Say, Think, Do, Feel', completed: false },
          { id: 'int335-u1-4', title: 'Contextual Inquiries, Extreme Users & Active Observation', completed: false },
        ]
      },
      {
        unitNumber: 2,
        title: 'Define & Ideation Frameworks',
        topics: [
          { id: 'int335-u2-1', title: 'Point of View (POV) Problem Statements and User Needs', completed: false },
          { id: 'int335-u2-2', title: 'How Might We (HMW) Question Formulation', completed: false },
          { id: 'int335-u2-3', title: 'SCAMPER Technique (Substitute, Combine, Adapt, Modify, Put to other use, Eliminate, Reverse)', completed: false },
          { id: 'int335-u2-4', title: 'Brainstorming Rules, Crazy Eights & Dot Voting', completed: false },
        ]
      },
      {
        unitNumber: 3,
        title: 'Prototyping, MVP & Validation',
        topics: [
          { id: 'int335-u3-1', title: 'Low-Fidelity Paper Prototyping vs High-Fidelity Wireframes', completed: false },
          { id: 'int335-u3-2', title: 'Minimum Viable Product (MVP) Hypotheses & Riskiest Assumption Testing', completed: false },
          { id: 'int335-u3-3', title: 'Usability Testing Feedback Grids & Customer Journey Mapping', completed: false },
          { id: 'int335-u3-4', title: 'NABC Pitch Framework (Need, Approach, Benefit, Competition) & Presentation', completed: false },
        ]
      }
    ]
  },
  {
    code: 'MTH401',
    name: 'Discrete Mathematics',
    description: 'Propositional and predicate logic, recurrence relations, combinatorics, relations, graph theory, and cryptography.',
    creditHours: 4,
    priorityScore: 8,
    units: [
      {
        unitNumber: 1,
        title: 'Logic & Proof Techniques',
        topics: [
          { id: 'mth401-u1-1', title: 'Propositional Logic, Truth Tables, and Logical Equivalences', completed: false },
          { id: 'mth401-u1-2', title: 'Predicates, Quantifiers, and Negation of Quantified Statements', completed: false },
          { id: 'mth401-u1-3', title: 'Rules of Inference and Fallacies', completed: false },
          { id: 'mth401-u1-4', title: 'Proof Techniques: Direct, Contrapositive, Contradiction, and Induction', completed: false },
        ]
      },
      {
        unitNumber: 2,
        title: 'Recurrence Relations & Combinatorics',
        topics: [
          { id: 'mth401-u2-1', title: 'Sum Rule, Product Rule, Pigeonhole Principle and Extended Form', completed: false },
          { id: 'mth401-u2-2', title: 'Permutations, Combinations & Binomial Coefficients', completed: false },
          { id: 'mth401-u2-3', title: 'Linear Homogeneous Recurrence Relations with Constant Coefficients', completed: false },
          { id: 'mth401-u2-4', title: 'Particular Solutions for Non-Homogeneous Recurrence Relations', completed: false },
          { id: 'mth401-u2-5', title: 'Generating Functions Formulation and Applications', completed: false },
        ]
      },
      {
        unitNumber: 3,
        title: 'Sets, Relations & Functions',
        topics: [
          { id: 'mth401-u3-1', title: 'Set Operations, Cartesian Products, and Power Sets', completed: false },
          { id: 'mth401-u3-2', title: 'Relations: Reflexive, Symmetric, Transitive, and Anti-symmetric Properties', completed: false },
          { id: 'mth401-u3-3', title: 'Equivalence Relations and Equivalence Classes / Partitions', completed: false },
          { id: 'mth401-u3-4', title: 'Partial Orders, Posets, Hasse Diagrams, and Lattices', completed: false },
        ]
      },
      {
        unitNumber: 4,
        title: 'Graph Theory & Trees',
        topics: [
          { id: 'mth401-u4-1', title: 'Simple Graphs, Multigraphs, Handshaking Lemma & Degree Sequences', completed: false },
          { id: 'mth401-u4-2', title: 'Euler Paths / Circuits and Hamiltonian Cycles', completed: false },
          { id: 'mth401-u4-3', title: 'Planar Graphs, Euler Formula (V - E + F = 2), and Graph Coloring', completed: false },
          { id: 'mth401-u4-4', title: 'Trees: Rooted Trees, Binary Trees & Spanning Trees (Kruskal/Prim)', completed: false },
        ]
      },
      {
        unitNumber: 5,
        title: 'Number Theory & Cryptography',
        topics: [
          { id: 'mth401-u5-1', title: 'Divisibility, Greatest Common Divisor (GCD) & Euclidean Algorithm', completed: false },
          { id: 'mth401-u5-2', title: 'Extended Euclidean Algorithm and Modular Inverses', completed: false },
          { id: 'mth401-u5-3', title: 'Modular Arithmetic and Congruence Relations', completed: false },
          { id: 'mth401-u5-4', title: 'Fermat Little Theorem & Chinese Remainder Theorem', completed: false },
          { id: 'mth401-u5-5', title: 'Public Key Cryptography: RSA Algorithm Principles', completed: false },
        ]
      }
    ]
  },
  {
    code: 'SPA602',
    name: 'Foundation Spanish II',
    description: 'Grammar, vocabulary, routine conversations, past experiences (pretérito perfecto), and Spanish communication.',
    creditHours: 2,
    priorityScore: 5,
    units: [
      {
        unitNumber: 1,
        title: 'Saludos, Presentaciones y Descripciones',
        topics: [
          { id: 'spa602-u1-1', title: 'Greetings, Salutations, and Personal Introductions', completed: false },
          { id: 'spa602-u1-2', title: 'Describing Personality, Physical Appearance, and Profession', completed: false },
          { id: 'spa602-u1-3', title: 'Ser vs Estar Fundamental Distinctions', completed: false },
        ]
      },
      {
        unitNumber: 2,
        title: 'Barrio, Ubicación y Orientación',
        topics: [
          { id: 'spa602-u2-1', title: 'Vocabulary for City, Neighborhood, and Transportation', completed: false },
          { id: 'spa602-u2-2', title: 'Giving and Asking for Directions (cerca de, lejos de, a la derecha)', completed: false },
          { id: 'spa602-u2-3', title: 'Prepositions of Place & Hay vs Está/Están', completed: false },
        ]
      },
      {
        unitNumber: 3,
        title: 'Rutina Diaria y Preferencias',
        topics: [
          { id: 'spa602-u3-1', title: 'Reflexive Verbs for Daily Routine (levantarse, ducharse, acostarse)', completed: false },
          { id: 'spa602-u3-2', title: 'Telling Time, Daily Timetables and Frequency Adverbs', completed: false },
          { id: 'spa602-u3-3', title: 'Expressing Likes, Dislikes, and Preferences (Gustar, Encantar, Preferir)', completed: false },
        ]
      },
      {
        unitNumber: 4,
        title: 'Peticiones, Consejos y Obligación',
        topics: [
          { id: 'spa602-u4-1', title: 'Asking for Help, Politeness Markers (Por favor, ¿Puedes...?)', completed: false },
          { id: 'spa602-u4-2', title: 'Expressing Obligation (Tener que + infinitivo, Hay que + infinitivo)', completed: false },
          { id: 'spa602-u4-3', title: 'Giving Advice and Recommendations (Deberías + infinitivo)', completed: false },
        ]
      },
      {
        unitNumber: 5,
        title: 'Experiencias Recientes (Pretérito Perfecto)',
        topics: [
          { id: 'spa602-u5-1', title: 'Pretérito Perfecto Formation (Haber + Participio Pasado -ado/-ido)', completed: false },
          { id: 'spa602-u5-2', title: 'Irregular Participles (abierto, hecho, dicho, visto, escrito, etc.)', completed: false },
          { id: 'spa602-u5-3', title: 'Time Markers: Hoy, esta semana, nunca, alguna vez, ya, todavía no', completed: false },
        ]
      }
    ]
  }
];
