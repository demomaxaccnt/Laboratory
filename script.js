document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to animate
    const animateElements = document.querySelectorAll('.card, .stat-item, .section-header');

    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });

    // Add visible class styles dynamically
    const style = document.createElement('style');
    style.innerHTML = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // Chat Widget Logic
    const chatToggle = document.getElementById('chat-toggle');
    const chatWindow = document.getElementById('chat-window');
    const chatClose = document.getElementById('chat-close');
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    const chatMessages = document.getElementById('chat-messages');

    // ---------------------------------------------------------
    // ⚠️ CONFIGURATION: Put your Google Gemini API Key here
    // Get one at: https://aistudio.google.com/app/apikey
    const API_KEY = 'YOUR_GEMINI_API_KEY_HERE';
    // ---------------------------------------------------------

    // Toggle Chat Window
    chatToggle.addEventListener('click', () => {
        chatWindow.classList.toggle('active');
        if (chatWindow.classList.contains('active')) {
            chatInput.focus();
        }
    });

    chatClose.addEventListener('click', () => {
        chatWindow.classList.remove('active');
    });

    // Send Message Logic
    async function sendMessage() {
        const message = chatInput.value.trim();
        if (message) {
            // 1. Add User Message
            addMessage(message, 'user-message');
            chatInput.value = '';
            chatInput.disabled = true; // Disable input while waiting

            // 2. Show "Thinking..." indicator
            const loadingId = addMessage("Thinking...", 'bot-message');

            try {
                // 3. Call the Real AI
                const response = await callAI(message);

                // 4. Update the "Thinking..." message with real answer
                updateMessage(loadingId, response);
            } catch (error) {
                updateMessage(loadingId, "Error: Could not connect to AI. Please check your API Key.");
                console.error(error);
            } finally {
                chatInput.disabled = false;
                chatInput.focus();
            }
        }
    }

    // Function to call Google Gemini API
    async function callAI(userQuestion) {
        // Prepare the "Brain" context from your knowledge.js file
        const contextData = JSON.stringify(knowledgeBase);

        const fullPrompt = `
            System: You are a helpful AI assistant for a Chemical Laboratory.
            Use the following DATA to answer the user's question.
            If the answer is not in the DATA, say "I don't have that information, please contact us directly."
            Keep answers professional, concise, and scientific.
            
            DATA:
            ${contextData}

            User Question: ${userQuestion}
        `;

        // If no API key is set, return a mock response
        if (API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
            return "⚠️ AI Setup Required: Please open script.js and add your Google Gemini API Key to make me work!";
        }

        // Using Gemini 1.5 Flash model for speed and efficiency
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: fullPrompt }]
                }]
            })
        });

        const data = await response.json();

        if (data.error) {
            throw new Error(data.error.message);
        }

        // Extract text from Gemini response
        return data.candidates[0].content.parts[0].text;
    }

    function addMessage(text, className) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', className);
        messageDiv.textContent = text;
        messageDiv.id = 'msg-' + Date.now(); // Unique ID
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return messageDiv.id;
    }

    function updateMessage(id, newText) {
        const messageDiv = document.getElementById(id);
        if (messageDiv) {
            messageDiv.textContent = newText;
        }
    }

    chatSend.addEventListener('click', sendMessage);

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
});
