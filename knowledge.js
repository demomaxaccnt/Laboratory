const knowledgeBase = {
    "prices": [
        { keywords: ["price", "cost", "how much", "quote"], response: "Our basic chemical analysis starts at $150. Molecular synthesis projects start at $500. For a detailed quote, please contact us directly." },
        { keywords: ["spectroscopy price", "chromatography cost"], response: "Spectroscopy analysis is $200 per sample. Chromatography is $250 per sample." }
    ],
    "sampling": [
        { keywords: ["sampling", "sample", "collect"], response: "We accept various sample types including: 1. Solid State (Soil, Rocks, Polymers) 2. Liquid (Water, Solvents, Blood) 3. Gas (collected in Tedlar bags)." },
        { keywords: ["soil", "solid"], response: "For solid samples, we require at least 10g of material sealed in a sterile container." },
        { keywords: ["liquid", "water"], response: "Liquid samples must be provided in 50ml glass vials with Teflon-lined caps." }
    ],
    "methods": [
        { keywords: ["method", "analysis", "technique"], response: "We utilize state-of-the-art methods including: NMR Spectroscopy, Mass Spectrometry (MS), HPLC, and X-Ray Crystallography." },
        { keywords: ["nmr", "spectroscopy"], response: "Nuclear Magnetic Resonance (NMR) is used for determining the content and purity of a sample as well as its molecular structure." },
        { keywords: ["hplc", "chromatography"], response: "High-Performance Liquid Chromatography (HPLC) is used to separate, identify, and quantify each component in a mixture." }
    ],
    "general": [
        { keywords: ["hello", "hi", "hey"], response: "Hello! I am the Laboratory AI Assistant. Ask me about our prices, sampling methods, or analytical techniques." },
        { keywords: ["hours", "open", "time"], response: "Our lab operates 24/7 for automated processes. Human support is available Mon-Fri, 9am - 6pm." },
        { keywords: ["location", "address", "where"], response: "We are located at 12 Quantum Way, Science City, SC 90210." }
    ]
};

function findAnswer(userText) {
    const text = userText.toLowerCase();

    // Check all categories
    for (const category in knowledgeBase) {
        for (const item of knowledgeBase[category]) {
            // If any keyword matches
            if (item.keywords.some(keyword => text.includes(keyword))) {
                return item.response;
            }
        }
    }

    return "I'm not sure about that specific detail. Could you ask about our prices, sampling methods, or analysis types?";
}
