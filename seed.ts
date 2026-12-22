import { db } from "./index";
import { profiles, projects, siteSettings, activityLogs } from "./schema";
import { hashPassword } from "@/lib/auth";
import { sql } from "drizzle-orm";

export async function seedDatabaseIfEmpty() {
  try {
    const existingProjects = await db.select({ count: sql<number>`count(*)` }).from(projects);
    const count = Number(existingProjects[0]?.count || 0);

    if (count > 0) {
      return; // Already seeded
    }

    // 1. Seed default admin profile
    const adminPassword = process.env.ADMIN_INITIAL_PASSWORD || "NexoraAdmin2025!";
    const hashedPassword = hashPassword(adminPassword);

    await db.insert(profiles).values({
      id: "admin-root-001",
      email: "admin@nexora.example",
      fullName: "NEXORA System Administrator",
      role: "admin",
      passwordHash: hashedPassword,
    }).onConflictDoNothing();

    // 2. Seed site settings
    const defaultSettings = [
      { settingKey: "company_name", settingValue: "NEXORA Technologies" },
      { settingKey: "tagline", settingValue: "Beyond the Limits of Imagination." },
      { settingKey: "mission", settingValue: "Make advanced technology accessible." },
      { settingKey: "vision", settingValue: "Build a more intelligent future." },
      { settingKey: "headquarters", settingValue: "Mumbai, India" },
      { settingKey: "founded_year", settingValue: "2024" },
      { settingKey: "contact_email", settingValue: "hello@nexora.example" },
      { settingKey: "announcement_banner", settingValue: "NEXORA Interactive 3D Lab v2.4 testbed is live. Explore simulated neural architectures in real-time." },
      { settingKey: "allow_inquiries", settingValue: "true" },
      { settingKey: "disclaimer", settingValue: "Demonstration concept platform. All projects, statistics, and visual nodes are illustrative prototypes." },
    ];

    for (const s of defaultSettings) {
      await db.insert(siteSettings).values(s).onConflictDoNothing();
    }

    // 3. Seed demonstration projects
    const demoProjects = [
      {
        title: "SYNAPSE-X Neural Architecture",
        slug: "synapse-x-neural-architecture",
        category: "Artificial Intelligence",
        summary: "Hybrid neuromorphic computing architecture simulating adaptive synaptic plasticity for low-power edge intelligence.",
        description: "SYNAPSE-X is an illustrative research prototype developed to examine synaptic plasticity models on distributed edge nodes. By coupling sparse spiking neural networks with continuous latent state representations, the framework targets sub-millisecond inference latencies with 90% reduced energy footprint compared to conventional dense transformer networks. (Demonstration Concept)",
        technologies: ["PyTorch", "Spiking Neural Networks", "Rust", "CUDA", "WebAssembly"],
        imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
        status: "Active Research",
        featured: true,
        metrics: "Demonstration: 0.8ms Latency • 94.2% Sparsity Factor • 3.2x Efficiency Gain",
        liveDemoUrl: "/experience",
        githubUrl: "https://github.com/nexora-technologies/synapse-x-core",
      },
      {
        title: "AETHERIS Autonomous Swarm Mesh",
        slug: "aetheris-autonomous-swarm-mesh",
        category: "Robotics & Automation",
        summary: "Decentralized consensus and spatial telemetry coordination framework for cooperative autonomous aerial agents.",
        description: "AETHERIS addresses complex spatial coordination challenges across multi-agent drone swarms operating in GPS-denied environments. Leveraging visual-inertial odometry and peer-to-peer peerless gossip protocols, each node maps topological corridors dynamically while maintaining formation coherence. (Demonstration Concept)",
        technologies: ["ROS2", "C++20", "Embedded Rust", "P2P Gossip Mesh", "LIDAR SLAM"],
        imageUrl: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=80",
        status: "Prototype Phase",
        featured: true,
        metrics: "Demonstration: 64 Max Swarm Nodes • <5ms Peer Latency • Zero-GPS Resilient",
        liveDemoUrl: "/experience",
        githubUrl: "https://github.com/nexora-technologies/aetheris-mesh",
      },
      {
        title: "CHRONOS-CORE Temporal Data Engine",
        slug: "chronos-core-temporal-data-engine",
        category: "Data Intelligence",
        summary: "High-throughput continuous stream processing engine delivering predictive time-series modeling for industrial IoT.",
        description: "Engineered for million-event-per-second streaming workloads, CHRONOS-CORE unifies real-time event windowing with self-supervised temporal transformers. The engine forecasts anomaly thresholds and systemic deviations before critical industrial infrastructure failure. (Demonstration Concept)",
        technologies: ["Apache Arrow", "Kafka", "Go", "TensorFlow", "ClickHouse"],
        imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
        status: "Live Demonstration",
        featured: true,
        metrics: "Demonstration: 1.4M Events/sec • 99.98% Anomaly Detection • Sub-10ms Stream Ingest",
        liveDemoUrl: "/experience",
        githubUrl: "https://github.com/nexora-technologies/chronos-engine",
      },
      {
        title: "VORTEX-OS Microkernel Hypervisor",
        slug: "vortex-os-microkernel-hypervisor",
        category: "Cloud Architecture",
        summary: "Formal verification-backed type-safe microkernel operating system built for mission-critical edge cloud clusters.",
        description: "VORTEX-OS isolates device drivers, network protocol stacks, and userland applications into compartmentalized address spaces. By enforcing mathematical capability tokens, vulnerabilities in individual micro-services cannot cascade into system-wide privilege escalation. (Demonstration Concept)",
        technologies: ["Rust", "Bare Metal x86/ARM64", "eBPF", "Capability Tokens", "seL4 Inspired"],
        imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
        status: "Active Research",
        featured: false,
        metrics: "Demonstration: 4KB Microkernel Core • 120ns Context Switch • Zero Unsafe Codebase",
        liveDemoUrl: "/experience",
        githubUrl: "https://github.com/nexora-technologies/vortex-os",
      },
      {
        title: "NEURO-SYNTH BCI Signal Decoder",
        slug: "neuro-synth-bci-signal-decoder",
        category: "Emerging Technologies",
        summary: "Deep generative denoising pipeline translating noisy electroencephalogram signals into intention matrices.",
        description: "An exploratory bio-computational pipeline that filters high-density EEG sensor artifacts in real-time. Utilizing transformer-based spatial attention masks, the system resolves motor-cortex intention vectors with non-invasive electrode arrays. (Demonstration Concept)",
        technologies: ["Python", "Diffusion Filtering", "Signal DSP", "WebSockets", "Three.js HUD"],
        imageUrl: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=1200&q=80",
        status: "Concept",
        featured: true,
        metrics: "Demonstration: 128 Channel EEG Ingest • 87.4% Intention Classification • Real-time DSP",
        liveDemoUrl: "/experience",
        githubUrl: "https://github.com/nexora-technologies/neuro-synth",
      },
      {
        title: "CRYPTO-PRISM Quantum Shield",
        slug: "crypto-prism-quantum-shield",
        category: "Emerging Technologies",
        summary: "Post-quantum lattice cryptographic middleware safeguarding distributed cloud communications against Shor's algorithm.",
        description: "CRYPTO-PRISM integrates NIST-standardized Module-Lattice Key Encapsulation (ML-KEM) and Digital Signature algorithms into modern transport security pipelines, ensuring forward secrecy in anticipation of future quantum decryptions. (Demonstration Concept)",
        technologies: ["Kyber / ML-KEM", "Dilithium / ML-DSA", "OpenSSL 3.0", "Rust", "TLS 1.3"],
        imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
        status: "Prototype Phase",
        featured: false,
        metrics: "Demonstration: Level-5 Quantum Security • 1.2KB Public Key Size • 15μs Encapsulation",
        liveDemoUrl: "/experience",
        githubUrl: "https://github.com/nexora-technologies/crypto-prism",
      },
    ];

    for (const p of demoProjects) {
      await db.insert(projects).values(p);
    }

    // 4. Initial activity log entry
    await db.insert(activityLogs).values({
      adminId: "admin-root-001",
      action: "SYSTEM_INITIALIZED",
      entityType: "system",
      entityId: "nexora-genesis",
      details: "NEXORA Technologies production demonstration platform initialized with initial projects and security policies.",
    });

    console.log("Database successfully initialized with demonstration data.");
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}
