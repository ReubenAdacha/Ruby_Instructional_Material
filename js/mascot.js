
/* =================================
   RUBY THE FOX - MASCOT CONTROLLER
================================= */

(function () {
    const MASCOT_IMAGES = {
        welcome: "assets/mascot/ruby-welcome.png",
        happy: "assets/mascot/ruby-happy.png",
        thinking: "assets/mascot/ruby-thinking.png",
        correct: "assets/mascot/ruby-happy.png",
        encourage: "assets/mascot/ruby-encourage.png",
        learning: "assets/mascot/ruby-learning.png",
        sleeping: "assets/mascot/ruby-sleeping.png"
    };

    const MESSAGES = {
        welcome: [
            "Hello, superstar! Ready to learn Maths?",
            "Welcome back! Let's discover something new!",
            "Hi there! Ruby is happy to see you!"
        ],
        happy: [
            "Wow! You're doing wonderfully!",
            "That's the spirit! Keep going!",
            "Amazing work, superstar!"
        ],
        thinking: [
            "Hmm! Let's think about this together.",
            "Take your time. You've got this!",
            "Let's break this question into smaller steps."
        ],
        correct: [
            "Fantastic! Your answer is correct!",
            "Brilliant! You got it right!",
            "Excellent work! Keep shining!"
        ],
        encourage: [
            "Almost there! Give it another try.",
            "Don't give up. Learning takes practice!",
            "Mistakes help us learn. Try again!"
        ],
        learning: [
            "Let's learn something interesting today!",
            "Are you ready? Let's explore Maths!",
            "One step at a time. We can do this!"
        ],
        sleeping: [
            "I'll be right here when you need me!",
            "Just resting my paws. Click me to wake me up!"
        ]
    };

    const CLICK_MESSAGES = [
        "Hey! You clicked me!",
        "What shall we learn today?",
        "You're doing great. Keep it up!",
        "Did you know? Maths is everywhere!",
        "Let's make today a brilliant learning day!"
    ];

    let voiceEnabled = false;
    let currentMood = "welcome";

    // Create the mascot automatically.
    const mascot = document.createElement("div");
    mascot.className = "ruby-mascot";

    mascot.innerHTML = `
        <div class="ruby-mascot-panel">
            <button class="ruby-mascot-minimise"
                type="button"
                aria-label="Minimise Ruby"
                title="Minimise Ruby">−</button>

            <div class="ruby-mascot-message"
                id="rubyMessage"
                aria-live="polite">
                <strong>Ruby the Fox</strong>
                Hello, superstar! Ready to learn Maths?
            </div>

            <div class="ruby-mascot-controls">
                <button type="button" id="rubyVoice">
                    🔇 Voice off
                </button>

                <button type="button" id="rubyHint">
                    💡 Help me
                </button>
            </div>
        </div>

        <button class="ruby-mascot-character"
            type="button"
            id="rubyCharacter"
            aria-label="Click Ruby to interact">

            <img src="${MASCOT_IMAGES.welcome}"
                alt="Ruby the friendly red fox mascot"
                id="rubyImage">
        </button>
    `;

    document.body.appendChild(mascot);

    const image = mascot.querySelector("#rubyImage");
    const message = mascot.querySelector("#rubyMessage");
    const character = mascot.querySelector("#rubyCharacter");
    const voiceButton = mascot.querySelector("#rubyVoice");
    const hintButton = mascot.querySelector("#rubyHint");
    const minimiseButton = mascot.querySelector(
        ".ruby-mascot-minimise"
    );

    function chooseMessage(mood) {
        const messages = MESSAGES[mood] || MESSAGES.welcome;
        return messages[Math.floor(Math.random() * messages.length)];
    }

    function speak(text) {
        if (!voiceEnabled || !("speechSynthesis" in window)) {
            return;
        }

        window.speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance(text);
        speech.lang = "en-GB";
        speech.rate = 0.9;
        speech.pitch = 1.2;

        window.speechSynthesis.speak(speech);
    }

    function setMood(mood, customMessage) {
        if (!MASCOT_IMAGES[mood]) {
            mood = "welcome";
        }

        currentMood = mood;

        image.src = MASCOT_IMAGES[mood];
        image.alt = `Ruby the Fox - ${mood} expression`;

        const text = customMessage || chooseMessage(mood);

        message.innerHTML = `
            <strong>Ruby the Fox</strong>
            ${text}
        `;

        speak(text);

        mascot.classList.remove("is-minimised");
        minimiseButton.textContent = "−";
        minimiseButton.setAttribute("aria-label", "Minimise Ruby");
    }

    // Clicking Ruby creates a random reaction.
    character.addEventListener("click", function () {
        const randomMessage =
            CLICK_MESSAGES[
                Math.floor(Math.random() * CLICK_MESSAGES.length)
            ];

        setMood("happy", randomMessage);
    });

    // Optional voice control.
    voiceButton.addEventListener("click", function () {
        voiceEnabled = !voiceEnabled;

        voiceButton.textContent = voiceEnabled
            ? "🔊 Voice on"
            : "🔇 Voice off";

        if (voiceEnabled) {
            speak("Hello! I'm Ruby. Let's learn together!");
        } else if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }
    });

    // Hint button.
    hintButton.addEventListener("click", function () {
        setMood(
            "thinking",
            "Read the question carefully. What information do you already know?"
        );
    });

    // Minimise and restore Ruby.
    minimiseButton.addEventListener("click", function () {
        mascot.classList.toggle("is-minimised");

        const minimised = mascot.classList.contains("is-minimised");

        minimiseButton.textContent = minimised ? "+" : "−";
        minimiseButton.setAttribute(
            "aria-label",
            minimised ? "Expand Ruby" : "Minimise Ruby"
        );

        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }
    });

    // Public controls for other learning activities.
    window.RubyMascot = {
        setMood: setMood,

        welcome: () => setMood("welcome"),
        happy: () => setMood("happy"),
        thinking: () => setMood("thinking"),
        correct: () => setMood("correct"),
        encourage: () => setMood("encourage"),
        learning: () => setMood("learning"),
        sleeping: () => setMood("sleeping"),

        say: (text) => setMood(currentMood, text),

        hide: () => mascot.classList.add("is-hidden"),
        show: () => mascot.classList.remove("is-hidden")
    };

    // Initial greeting. Voice remains off until the pupil enables it.
    setMood("welcome");

})();
