const knowledgeBase = {
    "prices": [
        { keywords: ["price", "cost", "how much", "quote"], response: "Our basic water analysis starts at $150. Soil testing starts at $200. Air quality monitoring starts at $300 per site. For a detailed quote, please contact us." },
        { keywords: ["water price", "water cost"], response: "Water analysis packages start at $150 for basic potability and go up to $500 for full industrial compliance panels." }
    ],
    "sampling": [
        { keywords: ["sampling", "sample", "collect"], response: "We accept various sample types: 1. Water (sterile bottles) 2. Soil (clean bags) 3. Air (filters/canisters)." },
        { keywords: ["soil", "solid"], response: "For soil samples, collect at least 200g from multiple spots in the area to ensure a representative sample." },
        { keywords: ["water", "liquid"], response: "Water samples should be collected in our provided sterile bottles. Keep refrigerated and deliver within 24 hours." }
    ],
    "methods": [
        { keywords: ["method", "analysis", "technique"], response: "We use EPA-approved methods including ICP-MS for metals, GC-MS for organics, and Ion Chromatography for anions." },
        { keywords: ["water testing", "water analysis"], response: "We test for pH, turbidity, bacteria (E. coli), heavy metals, and organic pollutants." },
        { keywords: ["air testing", "air quality"], response: "We monitor for Particulate Matter (PM2.5/PM10), Volatile Organic Compounds (VOCs), and gases like CO2 and NO2." }
    ],
    "general": [
        { keywords: ["hello", "hi", "hey"], response: "Hello! I am the Eco Assistant. Ask me about water testing, soil analysis, or air quality monitoring." },
        { keywords: ["hours", "open", "time"], response: "Our lab receives samples Mon-Fri, 8am - 5pm. Emergency testing is available 24/7." },
        { keywords: ["location", "address", "where"], response: "We are located at 12 Green Way, Eco City, EC 90210." }
    ]
};

// ... (The rest of the file is handled by script.js logic, this file just holds data)
