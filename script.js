// 🛑 KEEP THE QUOTATION MARKS AROUND YOUR KEY! 🛑
const GEMINI_API_KEY = "AIzaSyAasS-9pkPM2jJeb-Ta6UaN2sINmZUjpI4";

document.addEventListener('DOMContentLoaded', () => {
    console.log("Serenity Mind JS Loaded Successfully!");

    // ==========================================
    // 1. MOBILE MENU LOGIC
    // ==========================================
    try {
        const mobileBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        const menuIcon = document.querySelector('#mobile-menu-btn .material-symbols-outlined');

        if (mobileBtn && mobileMenu) {
            mobileBtn.addEventListener('click', () => {
                const isHidden = mobileMenu.classList.contains('hidden');
                if (isHidden) {
                    mobileMenu.classList.remove('hidden');
                    if (menuIcon) menuIcon.textContent = 'close';
                } else {
                    mobileMenu.classList.add('hidden');
                    if (menuIcon) menuIcon.textContent = 'menu';
                }
            });
        }
    } catch (error) { console.error("Menu Error:", error); }

    // ==========================================
    // 2. DYNAMIC DATE LOGIC (Mood Page)
    // ==========================================
    try {
        const dateElement = document.getElementById('current-date');
        const yearElement = document.getElementById('year');
        const currentDate = new Date();
        const options = { month: 'short', day: 'numeric', year: 'numeric' };
        if (dateElement) dateElement.textContent = currentDate.toLocaleDateString('en-US', options);
        if (yearElement) yearElement.textContent = currentDate.getFullYear();
    } catch (error) { console.error("Date Error:", error); }

    // ==========================================
    // 3. MOOD TRACKER LOGIC
    // ==========================================
    try {
        const moodBtns = document.querySelectorAll('.mood-btn');
        const saveMoodBtn = document.getElementById('save-mood-btn');
        const intensitySlider = document.getElementById('intensity-slider');
        const intensityVal = document.getElementById('intensity-val');

        if (saveMoodBtn) {
            moodBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    // Reset all buttons
                    moodBtns.forEach(b => {
                        b.classList.remove('ring-2', 'ring-primary', 'bg-blue-50');
                        b.querySelector('span:first-child').classList.add('grayscale', 'opacity-60');
                        b.querySelector('span:first-child').classList.remove('scale-125');
                    });
                    // Highlight clicked button
                    btn.classList.add('ring-2', 'ring-primary', 'bg-blue-50');
                    btn.querySelector('span:first-child').classList.remove('grayscale', 'opacity-60');
                    btn.querySelector('span:first-child').classList.add('scale-125');
                });
            });

            if (intensitySlider && intensityVal) {
                intensitySlider.addEventListener('input', (e) => {
                    let val = e.target.value;
                    let text = val < 33 ? 'Low' : (val < 66 ? 'Medium' : 'High');
                    intensityVal.textContent = text;
                });
            }

            saveMoodBtn.addEventListener('click', () => {
                const originalText = saveMoodBtn.textContent;
                saveMoodBtn.textContent = 'Saved Successfully!';
                saveMoodBtn.classList.remove('from-primary', 'to-blue-600');
                saveMoodBtn.classList.add('from-emerald-500', 'to-emerald-600');

                setTimeout(() => {
                    saveMoodBtn.textContent = originalText;
                    saveMoodBtn.classList.add('from-primary', 'to-blue-600');
                    saveMoodBtn.classList.remove('from-emerald-500', 'to-emerald-600');

                    moodBtns.forEach(b => {
                        b.classList.remove('ring-2', 'ring-primary', 'bg-blue-50');
                        b.querySelector('span:first-child').classList.add('grayscale', 'opacity-60');
                        b.querySelector('span:first-child').classList.remove('scale-125');
                    });
                    if (intensitySlider) intensitySlider.value = 75;
                    if (intensityVal) intensityVal.textContent = 'High';
                }, 2000);
            });
        }
    } catch (error) { console.error("Mood Tracker Error:", error); }

    // ==========================================
    // 4. AI CHATBOT LOGIC
    // ==========================================
    try {
        const chatHistory = document.getElementById('chat-history');
        const chatInput = document.getElementById('chat-input');
        const sendBtn = document.getElementById('send-btn');
        const promptBtns = document.querySelectorAll('.chat-prompt-btn');

        if (sendBtn && chatInput && chatHistory) {
            function getCurrentTime() {
                let now = new Date();
                let hours = now.getHours();
                let minutes = now.getMinutes();
                let ampm = hours >= 12 ? 'PM' : 'AM';
                hours = hours % 12 || 12;
                minutes = minutes < 10 ? '0' + minutes : minutes;
                return `${hours}:${minutes} ${ampm}`;
            }

            function appendMessage(text, isUser, id = null) {
                const timeStr = getCurrentTime();
                const msgWrapper = document.createElement('div');
                if (id) msgWrapper.id = id;

                msgWrapper.className = isUser
                    ? 'flex flex-col items-end max-w-[85%] ml-auto mt-4 animate-float'
                    : 'flex flex-col items-start max-w-[85%] mt-4 animate-float';
                msgWrapper.style.animationDuration = '8s';
                msgWrapper.style.animationIterationCount = '1';

                const innerBox = document.createElement('div');
                innerBox.className = isUser
                    ? 'bg-gradient-to-br from-primary to-blue-600 text-white p-4 md:p-5 rounded-3xl rounded-tr-sm text-[15px] font-medium shadow-[0_8px_20px_rgba(34,100,142,0.3)]'
                    : 'bg-white text-gray-800 p-4 md:p-5 rounded-3xl rounded-tl-sm border border-gray-100 text-[15px] font-medium leading-relaxed shadow-[0_8px_20px_rgba(0,0,0,0.03)]';

                innerBox.textContent = text;

                const timeSpan = document.createElement('span');
                timeSpan.className = isUser
                    ? 'text-[10px] mt-2 font-bold text-gray-400 uppercase tracking-wider mr-2'
                    : 'text-[10px] mt-2 font-bold text-gray-400 uppercase tracking-wider ml-2';
                timeSpan.textContent = `${isUser ? 'You' : 'Serenity AI'} • ${timeStr}`;

                msgWrapper.appendChild(innerBox);
                msgWrapper.appendChild(timeSpan);
                chatHistory.appendChild(msgWrapper);
                chatHistory.scrollTop = chatHistory.scrollHeight;
            }

            async function fetchGeminiResponse(userMessage) {
                if (!GEMINI_API_KEY || GEMINI_API_KEY === "PASTE_YOUR_REAL_KEY_HERE" || !GEMINI_API_KEY.startsWith("AIza")) {
                    return "⚠️ Error: Invalid API Key. Make sure you pasted your real Google API key into script.js inside the quotation marks!";
                }

                const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${GEMINI_API_KEY}`;
                const systemPrompt = "You are Serenity AI, an empathetic, non-judgmental mental health companion. Keep your responses short (1-3 sentences), warm, and conversational. Do not use bold formatting. The user says: " + userMessage;

                try {
                    const response = await fetch(url, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ contents: [{ parts: [{ text: systemPrompt }] }] })
                    });
                    const data = await response.json();

                    if (!response.ok) {
                        return "⚠️ API Error: " + (data.error?.message || "Could not connect to Google Gemini.");
                    }
                    return data.candidates[0].content.parts[0].text.replace(/\*/g, '');
                } catch (error) {
                    return "I'm having a little trouble connecting to the internet right now. Please try again in a moment.";
                }
            }

            async function handleSend() {
                const text = chatInput.value.trim();
                if (!text) return;

                appendMessage(text, true);
                chatInput.value = '';

                const typingId = 'typing-' + Date.now();
                appendMessage("Serenity is typing...", false, typingId);

                let aiResponse = await fetchGeminiResponse(text);

                const typingMsg = document.getElementById(typingId);
                if (typingMsg) typingMsg.remove();

                appendMessage(aiResponse, false);
            }

            // Click listener for the send button
            sendBtn.addEventListener('click', (e) => {
                e.preventDefault();
                handleSend();
            });

            // Enter key listener
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    handleSend();
                }
            });

            // Prompt buttons logic
            promptBtns.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    chatInput.value = btn.textContent;
                    handleSend();
                });
            });
        }
    } catch (error) { console.error("Chat Error:", error); }
});