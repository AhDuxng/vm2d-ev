// =============================================
// Hang so du lieu cho toan bo ung dung
// =============================================

// Menu dieu huong chinh
export const NAV_LINKS = [
  { label: 'Vision', href: '#vision' },
  { label: 'Projects', href: '#projects' },
  { label: 'Partners', href: '#partners' },
  { label: 'Team', href: '#team' },
];

// Cac the vision card
export const VISION_CARDS = [
  {
    id: 'ai-first',
    icon: 'psychology',
    title: 'AI-First Thinking',
    description: 'We embed intelligence at the kernel level of every project, ensuring machine learning isn\'t just a feature, but the core architecture.',
    colorClass: 'primary',
  },
  {
    id: 'real-world',
    icon: 'impact',
    title: 'Real-World Impact',
    description: 'Our systems transition from theoretical frameworks to deployment environments that solve complex industrial and creative challenges.',
    colorClass: 'tertiary',
  },
  {
    id: 'data-sovereignty',
    icon: 'data',
    title: 'Data Sovereignty',
    description: 'Building the future of privacy-preserving compute, where institutional data remains secure while powering global insights.',
    colorClass: 'container',
  },
];

// Cac du an trong portfolio
export const PROJECTS = [
  {
    id: 'ethercore',
    title: 'Project: EtherCore',
    description: 'A decentralized AI inference network designed for low-latency edge computing. Redefining how intelligence flows across the synthetic horizon.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCU4mwhTUXHpaPp-hLel68bWmtD4A-V9q8BrKMEfYa1BhqCNbMjvp8M3l1niboa4DnbN2TWM6dgD-WsSp74IDGzXoCgNQG9IVGQoJebOqDMHDNvtMCtLQGTdIVYh3BwMOMcV4uyLTeGEMJ2e7e5JedNSbgIL82ehAF8FtKxAylyb6lypsRf_-4G8rtqoG3bibE-9SsBPlWoDt45LDlM859AMYE3hmx9i3TzDNK5a23zdNbmeFnwQUzJouokQYqnJXTR4RaFDvdysPo',
    tags: [
      { label: 'Neural Engine', variant: 'primary' },
      { label: 'Active', variant: 'neutral' },
    ],
    size: 'large',
  },
  {
    id: 'visio-llm',
    title: 'Visio-LLM',
    description: 'Multimodal vision systems for autonomous architectural design and structural simulation.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWzaEOkZy_fnjfQJdm_bTJxFKQTz0GUNS8rndlXgrDiZa9NLdK5vvCDxdX-nKLWP7P3hH8E31xfEEkI2E3GUEWbXKCfcgHUChlhB5dzJp8-4YObfGrkP1BiKRAn4Yxo9lMQkxesRk65N5fngjEIE9IH-slNPv2S7jA-eeYI70azM24ehrlEl-VKyuSk3OHbadPMa56QA3acU82yu9a6oWOrR3xtxuL3NMYNn2gmnGCWKK9EV7WLeuMjUxXTPRRcNJ1R251VWBVHbI',
    tags: [
      { label: 'Gen-AI', variant: 'tertiary' },
    ],
    size: 'small',
  },
  {
    id: 'omni-kernel',
    title: 'Omni-Kernel',
    description: 'Standardizing the AI stack across heterogeneous compute clusters.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvo7lDEJVDjHrsnX9y1PsO-url_X9AfnC8zYs6gd6XygbXoeLEUQgC5fCFYCydCDAFVb2faK_PdPp_cZUbUXCnf4qXvEjdJsLmb1b4iVQ0CtuQUfQKq3Trh0NrvghTwppniNv4fMt2D8HpfBD6C5JY7AaQTreSWJlD1pvIyQuYF4qX_3gdeNydufAiOY4fxDeOMBDNvcjH5bWXZqrNh_q-ss-o9pPGKgbv-pGg5SLoIlkWTF8X6dJd5F_gUGjMnljh5awI2ZcVck4',
    tags: [],
    size: 'small',
  },
  {
    id: 'synthetic-sandbox',
    title: 'Synthetic Sandbox',
    description: 'A world-class training ground for agentic workflows, featuring real-time feedback loops and recursive learning protocols.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcM2P_8cR5avRCWGmoe05fi5KNjFH_ZBc-lU_n3M9q_OG2pgkqgQj8_8Tt70SvtXtHGLzbS4UKok7DIMfXFZLA_NCHa_eUkKWPytw2c4TnhdBzldtV2oUxS7pizXlnniKKUPCfC03EIhiBoL4Tt-p3XQ0JqvUdaVdsZA8spp89uM3cXQadbA7VnNyrLfEwh2oYkbC3xGFhGHHIdO7t0tvCXRYN1gfxA1P7dbtvpYeT12wBFaecc8rYjC2fDKnlJL3Sl4-rmXEoaoc',
    tags: [],
    size: 'large',
  },
];

// Doi tac
export const PARTNERS = [
  'COSMOS',
  'VECTOR_',
  'HEURISTIC',
  'NEURALUX',
  'VOID_SYS',
];

// Thanh vien doi ngu
export const TEAM_MEMBERS = [
  {
    id: 'aris-vane',
    name: 'Dr. Aris Vane',
    role: 'Chief Architect',
    roleColor: 'var(--color-primary)',
    description: 'Ex-NeuralLink architect specializing in cortical computation and etheric networks.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5r2DGy8WZ_ISLQXVPZepogWctDf31plvcwcS9ZC-3tLqk3d49RFqijdZa3pAbNtDybLBm2Y8KX8kxkszYtOICE78jOqegxXpENSl6Z9ka3sXWpgKLEQ3K7iCEwLwE9t06RpE-TiSI105_H9nQF8j1F3YBYB_8f6Nr8oBMCYY_vaNznSSPVa3sSnfTx_ba8yu19ItqgdUuKi2yN5fZev-NzqPqmxCAIPJ4D2c_sGkIdXM6dYAX_RpW9Nrsj8jDWZgc55luRqo522k',
    overlayColor: 'rgba(165, 231, 255, 0.2)',
  },
  {
    id: 'selin-kaelo',
    name: 'Selin Kaelo',
    role: 'LLM Lead',
    roleColor: 'var(--color-tertiary-container)',
    description: 'Pioneer in recursive learning models and semantic fluid dynamics.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDeUfVcxW8TCSXqateeLknDDcJ5c_Tg6HIeVSNDQfE14V_X8qiBXPx--FKT8a-kX9_6nDbQLVZCvejS9mZeACZyyXsmTpH47q1eQNVWszKCaN2azzp0tqIopeWqmMij5eBaxy5dw6IFECpJHBVV0XdkkP0fm6AWcBp01U5-pFQZqKRfco66VXktIzkZ98DFx9et9ysFEcGcmKnKbel_z4bregfZpNoYY80dxXBQk-zjdkCRNZ-lgKETgrzatGn5rNUIDB3QnZxokUg',
    overlayColor: 'rgba(203, 182, 255, 0.2)',
  },
  {
    id: 'marcus-thorne',
    name: 'Marcus Thorne',
    role: 'Core Infrastructure',
    roleColor: 'var(--color-primary-container)',
    description: 'Expert in distributed systems and zero-knowledge compute layers.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtaNn6SmKXHGaEaUC2B9AKzlqSvWeeLedspsDzM4wphBgntdvio-RVP3oXiWeqwJ-g9pNexREf5TVm-4-h7GygeYqIFF40jHJTOYPZL2kblF85oZeJ9z4K4FDSNDfGwlfaKQRCQf77j48Fk6ZVYMpebWXNE2yVz0c-VFkjf9IrGGhiYIfpwR1dPqS2vVq-ZzVEuP9YYI43Hacw7DwpNpEBca1dkgmnigmtYYe4c0xjIQpNHiF5KdQTf4VpaoSoNkBGETu2T5qd1dU',
    overlayColor: 'rgba(0, 210, 255, 0.2)',
  },
  {
    id: 'elara-moon',
    name: 'Elara Moon',
    role: 'Design Vision',
    roleColor: 'var(--color-on-surface)',
    description: 'Translating complex technical nodes into intuitive synthetic interfaces.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZx9WDCBPvlo5fZDP2sHlWxLwL5HBvjhYbate3hKMbO6lMrPPfbOc0Y-Bw1rgDqZ2Kbl8NZrFpYzrupIdlYQxmJyFPGPWT5HHYbzqGgxezokFlEz5Y5yLgkwRytY3XJ9bp77zbS_Ifj-ozKngdUS8DqhceMoMLasEtKMoneY21SJBQY6DOCq1jKMCkkka5PKCQnTD0iIEsUH5cCVQAxk6nkzXGUDNsuHwuYrYJp_OcCiCB_sMdHd-R4NdVF4VJFs9b7lCj8bQmXek',
    overlayColor: 'rgba(255, 255, 255, 0.1)',
  },
];

// Footer links
export const FOOTER_LINKS = {
  ecosystem: [
    { label: 'Documentation', href: '#' },
    { label: 'GitHub', href: '#' },
    { label: 'Status', href: '#' },
  ],
  connect: [
    { label: 'Twitter', href: '#' },
    { label: 'LinkedIn', href: '#' },
    { label: 'Discord', href: '#' },
  ],
};

// Hero section image
export const HERO_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVxj0A5vXXSIn25fcIBVNrIkCBZ2eQGKXZwY9HkevP95PqZ6yCclJGW4yVF3NA8zzs1p7b88odpeZetEgN2bo30aDpRLiCaABVN6gFi2KOcmo4sAclsjwY_RLCRsPniDPuuSBMRRf0NY8XIzb-aS6Ta9bfZ5xvdBp2OCYqwaf8Iqp5_FpLMjzRZpMGplTYzcTY0W70VlXKAR5fjCHufrp7WwRnaaJfTCxmChoA1bMAFPhGvqtyPU8o9NAxUivgZdVS-CaNIT0y6kE';
