console.log("La el. script loaded");

document.addEventListener("DOMContentLoaded", () => {

    /* ---------- SETTINGS ---------- */
    
    const WEB3FORMS_ACCESS_KEY = "f499a1a8-9b8e-43ff-acde-6a74634d2b17";
    const ORDER_EMAIL = "lael@gmail.com";


    /* ---------- MOBILE MENU ---------- */

    const menuToggle = document.getElementById("menu-toggle");
    const navigation = document.getElementById("navigation");

    if (menuToggle && navigation) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navigation.classList.toggle("active");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navigation.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navigation.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }


    /* ---------- "CHOOSE THIS SCENT" BUTTONS ---------- */

    const fragranceSelect = document.getElementById("customer-fragrance");

    document.querySelectorAll(".scent-link").forEach(button => {
        button.addEventListener("click", () => {
            if (fragranceSelect) {
                fragranceSelect.value = button.dataset.fragrance;
            }
            const orderSection = document.getElementById("order");
            if (orderSection) {
                orderSection.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    
    /* ---------- SCENT QUIZ ---------- */

    const quizStart = document.getElementById("quiz-start");
    const quizContent = document.getElementById("quiz-content");
    const quizResult = document.getElementById("quiz-result");

    const startBtn = document.getElementById("start-quiz");
    const exitBtn = document.getElementById("quiz-exit");
    const backBtn = document.getElementById("quiz-back");
    const restartBtn = document.getElementById("restart-quiz");
    const resultOrderBtn = document.getElementById("result-order");

    const questionCount = document.getElementById("question-count");
    const progressBar = document.getElementById("progress-bar");
    const questionTitle = document.getElementById("question-title");
    const questionDescription = document.getElementById("question-description");
    const optionsBox = document.getElementById("quiz-options");

    const quizReady =
        quizStart && quizContent && quizResult && startBtn && exitBtn &&
        backBtn && restartBtn && resultOrderBtn && questionCount &&
        progressBar && questionTitle && questionDescription && optionsBox;

    if (!quizReady) {
        console.error("Quiz: one or more elements are missing from index.html");
    } else {

        // soft = The Soft Muse, wild = The Wild Bloom, quiet = The Quiet Elegance
        const questions = [
            {
                title: "What does your perfect weekend look like?",
                description: "Pick the one that sounds most like you.",
                options: [
                    { text: "A cozy day with flowers, a good book and a candle", type: "soft" },
                    { text: "A spontaneous trip somewhere I've never been", type: "wild" },
                    { text: "A calm, well-planned day doing what I love", type: "quiet" },
                    { text: "Brunch with close friends and a long walk", type: "soft" }
                ]
            },
            {
                title: "Which word describes your style best?",
                description: "Think about how you like to show up.",
                options: [
                    { text: "Romantic", type: "soft" },
                    { text: "Playful", type: "wild" },
                    { text: "Timeless", type: "quiet" },
                    { text: "Colorful", type: "wild" }
                ]
            },
            {
                title: "What's your favorite time of day?",
                description: "The moment when you feel most like yourself.",
                options: [
                    { text: "Golden hour, soft and glowing", type: "soft" },
                    { text: "Morning, fresh and full of energy", type: "wild" },
                    { text: "Evening, calm and quiet", type: "quiet" },
                    { text: "Late night, warm and cozy", type: "quiet" }
                ]
            },
            {
                title: "Which place would you escape to?",
                description: "Choose the setting that calls to you.",
                options: [
                    { text: "A blooming garden in spring", type: "soft" },
                    { text: "A sunny beach or citrus grove", type: "wild" },
                    { text: "A quiet cabin surrounded by trees", type: "quiet" },
                    { text: "A charming little café in the city", type: "soft" }
                ]
            },
            {
                title: "How do you want to be remembered?",
                description: "The feeling you leave behind.",
                options: [
                    { text: "Warm, gentle and kind", type: "soft" },
                    { text: "Fun, bright and unforgettable", type: "wild" },
                    { text: "Graceful, calm and confident", type: "quiet" },
                    { text: "Effortlessly elegant", type: "quiet" }
                ]
            }
        ];

        const results = {
            soft: {
                name: "The Soft Muse",
                tagline: "Gentle, romantic, and quietly captivating.",
                description: "You find beauty in the little things. This soft floral fragrance matches your warm, thoughtful and romantic side.",
                family: "Soft Floral",
                notes: "Rose · Peony · Vanilla",
                mood: "Romantic & dreamy"
            },
            wild: {
                name: "The Wild Bloom",
                tagline: "Bright, playful, and full of life.",
                description: "You make every moment an adventure. This fresh and fruity fragrance matches your energy and your love of new experiences.",
                family: "Fresh & Fruity",
                notes: "Citrus · Jasmine · Fruits",
                mood: "Fun & adventurous"
            },
            quiet: {
                name: "The Quiet Elegance",
                tagline: "Warm, graceful, and timeless.",
                description: "Your presence speaks for itself. This woody and amber fragrance matches your calm confidence and timeless taste.",
                family: "Woody & Amber",
                notes: "Iris · Musk · Amber",
                mood: "Calm & confident"
            }
        };

        let currentQuestion = 0;
        let answers = []; // chosen option index for each question

        function showOnly(section) {
            quizStart.style.display = section === "start" ? "block" : "none";
            quizContent.style.display = section === "questions" ? "block" : "none";
            quizResult.style.display = section === "result" ? "block" : "none";
        }

        function renderQuestion() {
            const q = questions[currentQuestion];

            questionCount.textContent = `QUESTION ${currentQuestion + 1} OF ${questions.length}`;
            progressBar.style.width = `${(currentQuestion / questions.length) * 100}%`;
            questionTitle.textContent = q.title;
            questionDescription.textContent = q.description;

            optionsBox.innerHTML = "";

            q.options.forEach((option, index) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.textContent = option.text;

                if (answers[currentQuestion] === index) {
                    btn.style.background = "var(--sage)";
                    btn.style.color = "var(--evergreen)";
                }

                btn.addEventListener("click", () => selectAnswer(index));
                optionsBox.appendChild(btn);
            });

            backBtn.style.visibility = currentQuestion === 0 ? "hidden" : "visible";
        }

        function selectAnswer(index) {
            answers[currentQuestion] = index;

            if (currentQuestion < questions.length - 1) {
                currentQuestion++;
                renderQuestion();
            } else {
                progressBar.style.width = "100%";
                showResult();
            }
        }

        function calculateResult() {
            const score = { soft: 0, wild: 0, quiet: 0 };

            answers.forEach((optionIndex, qIndex) => {
                const type = questions[qIndex].options[optionIndex].type;
                score[type]++;
            });

            // highest score wins (ties go to the first one in this order)
            return Object.keys(score).reduce((a, b) => (score[b] > score[a] ? b : a));
        }

        function showResult() {
            const r = results[calculateResult()];

            document.getElementById("result-name").textContent = r.name;
            document.getElementById("result-tagline").textContent = r.tagline;
            document.getElementById("result-description").textContent = r.description;
            document.getElementById("result-family").textContent = r.family;
            document.getElementById("result-notes").textContent = r.notes;
            document.getElementById("result-mood").textContent = r.mood;

            resultOrderBtn.dataset.fragrance = r.name;
            showOnly("result");
        }

        function startQuiz() {
            currentQuestion = 0;
            answers = [];
            showOnly("questions");
            renderQuestion();
        }

        function resetQuiz() {
            currentQuestion = 0;
            answers = [];
            progressBar.style.width = "0";
            showOnly("start");
        }

        startBtn.addEventListener("click", startQuiz);
        restartBtn.addEventListener("click", startQuiz);
        exitBtn.addEventListener("click", resetQuiz);

        backBtn.addEventListener("click", () => {
            if (currentQuestion > 0) {
                currentQuestion--;
                renderQuestion();
            }
        });

        // "Order Your Match" pre-selects the matched fragrance in the form
        resultOrderBtn.addEventListener("click", () => {
            if (fragranceSelect && resultOrderBtn.dataset.fragrance) {
                fragranceSelect.value = resultOrderBtn.dataset.fragrance;
            }
        });
    }

    /* ---------- ORDER FORM ---------- */

    const orderForm = document.getElementById("order-form");

    if (orderForm) {
        const submitBtn = orderForm.querySelector(".form-submit");
        const submitLabel = submitBtn ? submitBtn.textContent : "";

        const statusMessage = document.createElement("p");
        statusMessage.setAttribute("role", "status");
        statusMessage.style.cssText =
            "grid-column: 1 / -1; font-size: 13px; font-weight: 700; display: none;";
        orderForm.appendChild(statusMessage);

        function showStatus(text, isError) {
            statusMessage.textContent = text;
            statusMessage.style.color = isError ? "#A33A3A" : "var(--evergreen)";
            statusMessage.style.display = "block";
        }

        function setSending(isSending) {
            if (!submitBtn) return;
            submitBtn.disabled = isSending;
            submitBtn.style.opacity = isSending ? "0.6" : "";
            submitBtn.style.cursor = isSending ? "wait" : "";
            submitBtn.textContent = isSending ? "Sending..." : submitLabel;
        }

        const emailConfigured = !WEB3FORMS_ACCESS_KEY.startsWith("YOUR_");

        // Sends the order to your inbox through Web3Forms
        async function sendOrderEmail(order) {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    access_key: WEB3FORMS_ACCESS_KEY,
                    subject: `New La el. Order - ${order.fragrance}`,
                    from_name: "La el. Website",
                    name: order.name,
                    email: order.email,          // customer's email (Reply goes to them)
                    fragrance: order.fragrance,
                    quantity: String(order.quantity),
                    message: order.message || "-"
                })
            });

            const result = await response.json().catch(() => ({}));

            if (!response.ok || !result.success) {
                throw new Error(`Web3Forms error: ${result.message || response.status}`);
            }
        }

        // Backup: opens the customer's email app with the order pre-filled
        function sendWithMailto(order) {
            const subject = encodeURIComponent(`New La el. Order - ${order.fragrance}`);
            const body = encodeURIComponent(
                `Name: ${order.name}\n` +
                `Email: ${order.email}\n` +
                `Fragrance: ${order.fragrance}\n` +
                `Quantity: ${order.quantity}\n` +
                `Message: ${order.message || "-"}`
            );
            window.location.href = `mailto:${ORDER_EMAIL}?subject=${subject}&body=${body}`;
        }

        function resetForm() {
            orderForm.reset();
            document.getElementById("customer-quantity").value = 1;
        }

        orderForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            const order = {
                name: document.getElementById("customer-name").value.trim(),
                email: document.getElementById("customer-email").value.trim(),
                fragrance: document.getElementById("customer-fragrance").value,
                quantity: parseInt(document.getElementById("customer-quantity").value, 10),
                message: document.getElementById("customer-message").value.trim()
            };

            const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(order.email);

            if (!order.name || !order.fragrance || !(order.quantity >= 1)) {
                showStatus("Please complete all required fields.", true);
                return;
            }
            if (!emailOk) {
                showStatus("Please enter a valid email address.", true);
                return;
            }

            // Web3Forms key not set yet -> use the mailto backup
            if (!emailConfigured) {
                console.warn("Web3Forms key not set in script.js - using mailto backup.");
                sendWithMailto(order);
                showStatus("Opening your email app to send the order. Please press Send there to finish.", false);
                return;
            }

            setSending(true);
            showStatus("Sending your order...", false);

            try {
                await sendOrderEmail(order);
                resetForm();
                showStatus(`Order submitted! Thank you, ${order.name}. We'll contact you by email to confirm.`, false);
            } catch (error) {
                console.error(error);
                showStatus("Something went wrong sending your order. Opening your email app as a backup...", true);
                setTimeout(() => sendWithMailto(order), 1200);
            } finally {
                setSending(false);
            }
        });
    }

});