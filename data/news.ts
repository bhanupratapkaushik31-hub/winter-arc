import { NewsBrief } from '@/types';

export const DAILY_NEWS_BRIEFS: NewsBrief[] = [
  {
    id: 'news-1',
    category: 'INDIA',
    headline: 'India Expands Semiconductor Fabrication Ecosystem with Micron and Tata Projects',
    summary: 'India\'s national semiconductor mission reached key milestones with multi-billion dollar fabrication units progressing across Gujarat and Assam. Cleanroom installations and talent development partnerships with top universities are scaling rapidly.',
    whyItMatters: 'Strengthens domestic high-tech manufacturing, reduces chip import dependency, and unlocks immense opportunities for electronics and hardware engineers.',
    source: 'Ministry of Electronics and Information Technology (MeitY)',
    date: '01 Oct 2026'
  },
  {
    id: 'news-2',
    category: 'TECHNOLOGY',
    headline: 'Linux Kernel 6.12 Mainline Integrates Real-Time Preemption (PREEMPT_RT)',
    summary: 'After nearly two decades of out-of-tree development, the PREEMPT_RT real-time preemption patchset has been officially merged into mainline Linux. This provides guaranteed deterministic latency directly inside the standard kernel.',
    whyItMatters: 'Enables industrial automation, robotics, high-frequency finance, and critical low-latency systems to run on standard Linux without bespoke realtime patches.',
    source: 'Kernel.org / LWN.net',
    date: '01 Oct 2026'
  },
  {
    id: 'news-3',
    category: 'AI',
    headline: 'Advancements in Reasoning LLMs and Local On-Device Agentic Inference',
    summary: 'New sparse reasoning architectures enable frontier-level reasoning benchmarks to run locally on consumer workstations using 4-bit quantization and speculatively decoded token streams.',
    whyItMatters: 'Reduces cloud inference costs and privacy risks, putting private autonomous coding agents and intelligence assistants onto local developer laptops.',
    source: 'ArXiv Computer Science (AI/ML)',
    date: '01 Oct 2026'
  },
  {
    id: 'news-4',
    category: 'BUSINESS',
    headline: 'Global Cloud Infrastructure Spending Tops New High Driven by AI Training and Storage',
    summary: 'Enterprise cloud spend grew by 21% year-over-year, driven heavily by accelerated compute clusters (Nvidia H100/B200) and scalable distributed object storage architectures across AWS, Azure, and Google Cloud.',
    whyItMatters: 'Deep understanding of cloud economics (FinOps), virtualization, and distributed architectures (CSE423) is a prime hiring demand for engineering graduates.',
    source: 'Gartner Research / Synergy Group',
    date: '01 Oct 2026'
  },
  {
    id: 'news-5',
    category: 'WORLD',
    headline: 'Clean Energy Investments Outpace Fossil Fuels Across Global Grids',
    summary: 'Solar photovoltaics and grid-scale battery storage installations added over 600 GW of capacity globally this calendar year, representing more than 85% of all new electricity generation capacity deployed worldwide.',
    whyItMatters: 'Accelerates the energy transition and demands software engineers capable of building distributed IoT grid management and smart energy forecasting algorithms.',
    source: 'International Energy Agency (IEA)',
    date: '01 Oct 2026'
  }
];
