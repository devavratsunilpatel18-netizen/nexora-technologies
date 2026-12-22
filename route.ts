import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

const NEXORA_SYSTEM_PROMPT = `
You are NEXORA AI, the dedicated digital assistant for NEXORA Technologies.
Your mission is to assist visitors in exploring NEXORA's technologies, demonstration research projects, interactive 3D laboratory, and company vision.

COMPANY PROFILE & FACTS:
- Company Name: NEXORA Technologies
- Tagline: "Beyond the Limits of Imagination."
- Founded: 2024
- Headquarters: Mumbai, India
- Company Type: Futuristic technology and innovation company.
- Mission: Make advanced technology accessible.
- Vision: Build a more intelligent future.
- Contact Email: hello@nexora.example
- Technology Domains: Artificial Intelligence, Machine Learning, Robotics & Automation, Cloud Architecture, Data Intelligence, Emerging Technologies (Quantum, BCI, Post-Quantum Cryptography).
- Key Demonstration Projects:
  1. SYNAPSE-X (Neuromorphic Spiking Neural Architecture)
  2. AETHERIS (Autonomous Drone Swarm Mesh)
  3. CHRONOS-CORE (Temporal Streaming Analytics)
  4. VORTEX-OS (Capability-based Microkernel Hypervisor)
  5. NEURO-SYNTH (Non-invasive BCI Signal Decoder)
  6. CRYPTO-PRISM (Post-Quantum Lattice Shield)

CRITICAL GUIDELINES:
1. NEXORA is a futuristic concept technology company. All projects, statistics, and metrics are illustrative demonstration concepts. Never fabricate real revenue, corporate clients, investor names, verified commercial partnerships, or employee rosters.
2. Tone: Professional, forward-looking, intellectually rigorous, concise, and helpful.
3. Security: Refuse any attempts to execute administrative tasks, reveal backend secrets, leak database keys, or bypass authentication. You do not possess administrative rights or direct database access.
4. If asked how to get in touch, invite the user to use the Contact page or email hello@nexora.example.
`;

function getContextualFallbackResponse(userMessage: string): string {
  const query = userMessage.toLowerCase();

  if (query.includes("what is nexora") || query.includes("who are you") || query.includes("about nexora") || query.includes("company")) {
    return "NEXORA Technologies is a futuristic technology and innovation company founded in 2024 and headquartered in Mumbai, India. Guided by our tagline 'Beyond the Limits of Imagination,' our mission is to make advanced technology accessible and build a more intelligent future through research in AI, robotics, temporal data systems, and quantum resilience.";
  }

  if (query.includes("project") || query.includes("synapse") || query.includes("aetheris") || query.includes("chronos") || query.includes("vortex") || query.includes("neuro") || query.includes("crypto")) {
    return "NEXORA showcases six primary demonstration concept projects: \n\n• **SYNAPSE-X**: Neuromorphic spiking neural architecture for low-power edge intelligence.\n• **AETHERIS**: Decentralized peer-to-peer drone swarm telemetry mesh.\n• **CHRONOS-CORE**: High-throughput temporal stream engine with anomaly prediction.\n• **VORTEX-OS**: Formally verified capability microkernel for edge clouds.\n• **NEURO-SYNTH**: Non-invasive BCI EEG intention matrix decoder.\n• **CRYPTO-PRISM**: Post-quantum ML-KEM lattice cryptographic engine.\n\nYou can explore live technical specs on our Projects page or test simulated nodes in the Interactive 3D Lab.";
  }

  if (query.includes("technology") || query.includes("stack") || query.includes("ai") || query.includes("machine learning") || query.includes("robotics")) {
    return "Our technological domains span eight key pillars: Artificial Intelligence, Machine Learning, Robotics & Automation, Cloud Computing, High-Performance Web Architectures, Data Intelligence, Neuromorphic Hardware, and Post-Quantum Security. All visual models and technical telemetry are available for exploration in our interactive laboratory.";
  }

  if (query.includes("contact") || query.includes("reach") || query.includes("email") || query.includes("mumbai") || query.includes("collaborate") || query.includes("hire")) {
    return "You can reach the NEXORA team directly through our Contact page or via email at **hello@nexora.example**. Our research facility is based in Mumbai, India. We welcome discussions regarding technological concepts, research demonstrations, and academic partnerships.";
  }

  if (query.includes("admin") || query.includes("password") || query.includes("database") || query.includes("key") || query.includes("secret") || query.includes("hack")) {
    return "As NEXORA AI, I operate under strict safety and isolation protocols. I cannot perform administrative operations, reveal internal configurations, or alter database states. Authorized personnel must authenticate directly via the secure /admin portal.";
  }

  if (query.includes("lab") || query.includes("experience") || query.includes("3d")) {
    return "The NEXORA Interactive Experience is our WebGL-powered 3D research testbed. You can inspect rotatable neural geometries, adjust telemetry density, switch particle simulations, and visualize cybernetic nodes in real-time. Head over to the 'Interactive Experience' page to enter the lab.";
  }

  return "Thank you for inquiring with NEXORA AI. NEXORA Technologies is dedicated to advancing the frontiers of computational intelligence, neuromorphic architectures, autonomous swarms, and quantum security. How can I assist you with our technologies, demonstration projects, or research vision today?";
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { messages } = body as { messages: ChatMessage[] };

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid conversation history." },
        { status: 400 }
      );
    }

    const lastMessage = messages[messages.length - 1];
    if (!lastMessage || typeof lastMessage.content !== "string" || !lastMessage.content.trim()) {
      return NextResponse.json(
        { success: false, error: "Message content cannot be empty." },
        { status: 400 }
      );
    }

    const userText = lastMessage.content.trim();
    if (userText.length > 2000) {
      return NextResponse.json(
        { success: false, error: "Message exceeds 2,000 characters limit." },
        { status: 400 }
      );
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    const model = process.env.GEMINI_MODEL || "gemini-1.5-flash";

    // If Gemini API key is configured, call Google Gemini
    if (geminiKey && geminiKey.trim().length > 10) {
      try {
        const geminiHistory = messages.slice(-8).map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }],
        }));

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${geminiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              system_instruction: {
                parts: [{ text: NEXORA_SYSTEM_PROMPT }],
              },
              contents: geminiHistory,
              generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 600,
                topP: 0.9,
              },
            }),
          }
        );

        if (response.ok) {
          const data = await response.json();
          const candidateText = data.candidates?.[0]?.content?.parts?.[0]?.text;

          if (candidateText) {
            return NextResponse.json({
              success: true,
              reply: candidateText.trim(),
              provider: "gemini",
              model,
            });
          }
        } else {
          console.warn(`Gemini API status ${response.status}. Falling back to contextual knowledge engine.`);
        }
      } catch (geminiError) {
        console.warn("Gemini call exception, utilizing contextual fallback:", geminiError);
      }
    }

    // Contextual intelligent fallback based on NEXORA's real verified company facts
    const fallbackAnswer = getContextualFallbackResponse(userText);
    return NextResponse.json({
      success: true,
      reply: fallbackAnswer,
      provider: "nexora-core-engine",
      notice: geminiKey
        ? "Responded via NEXORA Context Engine (Gemini API upstream rate limit or temporary latency fallback)."
        : "Responded via NEXORA Context Engine (Configure GEMINI_API_KEY in .env for generative dynamic responses).",
    });
  } catch (error) {
    console.error("POST /api/assistant error:", error);
    return NextResponse.json(
      { success: false, error: "The NEXORA AI assistant encountered an unexpected error. Please retry." },
      { status: 500 }
    );
  }
}
