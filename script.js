const questions = [
    {
        type: "drag-drop",
        question: "For each statement about making a basic presentation, select True or False:",
        statements: [
            { text: "You should minimize the text content in the presentation.", correct: "True" },
            { text: "You can only create Microsoft PowerPoint presentations on Windows computers.", correct: "False" },
            { text: "You can access Apple Keynote presentations from your Windows computer via iCloud.", correct: "True" },
            { text: "You should keep the contrast low between the text and the background color.", correct: "False" }
        ]
    },
    {
        type: "choice",
        question: "Which two methods do websites use to track the online browsing of their visitors? (Choose 2)",
        options: ["Private/incognito mode browsing", "VPN Tunnel", "GPS Location", "First-party cookies"],
        correct: [2, 3]
    },
    {
        type: "drag-drop",
        question: "For each statement about the printed document, select True or False:",
        statements: [
            { text: "You can change the document margins from the Print settings.", correct: "True" },
            { text: "Duplex printing prints the contents of the file on both sides of the paper.", correct: "True" },
            { text: "You can only change the paper size from the Page Configuration options.", correct: "False" },
            { text: "To maintain file formatting when distributing documents, print to PDF.", correct: "True" }
        ]
    },
    {
        type: "drag-drop",
        question: "For each statement about the difference between wired and wireless networks, select True or False:",
        statements: [
            { text: "An encrypted Wi-Fi connection is more secure than an Ethernet connection.", correct: "False" },
            { text: "Wi-Fi connections typically have fewer data transmission delays than Ethernet.", correct: "False" },
            { text: "An Ethernet connection typically provides faster network speeds than Wi-Fi.", correct: "True" }
        ]
    },
    {
        type: "choice",
        question: "At the start of the school year, your teacher sends an email to all students with a PDF attachment. You need to send it to your parents to print it. Which option should you use?",
        options: ["Reply", "Follow-up", "Reply All", "Forward"],
        correct: [3]
    },
    {
        type: "choice",
        question: "You and a partner are collaborating in the cloud at different times. What type of collaboration is this?",
        options: ["Simultaneous", "Asynchronous", "Synchronous", "Offline"],
        correct: [1]
    },
    {
        type: "drag-drop",
        question: "Select True if it's a reason a work becomes part of the public domain, and False if not:",
        statements: [
            { text: "The copyright has expired.", correct: "True" },
            { text: "The copyright owner did not follow renewal process.", correct: "True" },
            { text: "The copyright owner has chosen to place work in public domain.", correct: "True" }
        ]
    },
    {
        type: "drag-drop",
        question: "Select Yes if it is an example of good netizen etiquette in an office environment, or No if otherwise:",
        statements: [
            { text: "Include your coworkers as CC in all email messages.", correct: "No" },
            { text: "Share large files from servers or cloud storage instead of attaching them.", correct: "Yes" },
            { text: "Apply face-to-face standards to online interactions.", correct: "Yes" }
        ]
    },
    {
        type: "choice",
        question: "Which three devices emit information (output) when connected to a computer without a touch screen? (Choose 3)",
        options: ["Monitor", "Keyboard", "Printer", "Mouse", "Headphones"],
        correct: [0, 2, 4]
    },
    {
        type: "choice",
        question: "Your laptop is plugged in, but not charging. Which three things should you check? (Choose 3)",
        options: ["Power cord connection", "Battery level", "Wall outlet", "Laptop's power port", "Screen brightness"],
        correct: [0, 2, 3]
    },
    {
        type: "choice",
        question: "Which of the following are examples of mobile operating systems? (Choose 2)",
        options: ["Windows 11", "iOS", "macOS", "Android"],
        correct: [1, 3]
    },
    {
        type: "choice",
        question: "Which service allows you to use software applications through a web browser without installing them?",
        options: ["IaaS", "PaaS", "SaaS", "Local Installation"],
        correct: [2]
    },
    {
        type: "choice",
        question: "In Windows, where are deleted files temporarily stored before being permanently erased?",
        options: ["Downloads", "Desktop", "Recycle Bin", "Documents"],
        correct: [2]
    },
    {
        type: "choice",
        question: "Which two methods should you use to avoid computer-related injuries? (Choose 2)",
        options: [
            "Using high-end graphics cards",
            "Adjust the chair so your feet can rest flat on the floor",
            "Using a keyboard cover",
            "Using an ergonomic keyboard"
        ],
        correct: [1, 3]
    },
    {
        type: "choice",
        question: "What is the primary purpose of creating a data backup?",
        options: ["To speed up the computer", "To prevent file theft", "To recover data if the original is lost", "To compress large files"],
        correct: [2]
    }
];

let currentIdx = 0;
let score = 0;
let timeLeft = 1800; // 30 min
let userResults = [];
let selectedMulti = [];

// Timer
const timerInterval = setInterval(() => {
    timeLeft--;
    let mins = Math.floor(timeLeft / 60);
    let secs = timeLeft % 60;
    const tDisplay = document.getElementById('timer');
    if (tDisplay) tDisplay.innerText = `Time: ${mins}:${secs < 10 ? '0' + secs : secs}`;
    if (timeLeft <= 0) endQuiz();
}, 1000);

function loadQuestion() {
    const item = questions[currentIdx];
    selectedMulti = [];
    document.getElementById('progress-text').innerText = `Question: ${currentIdx + 1}/${questions.length}`;
    document.getElementById('progress-bar').style.width = `${(currentIdx / questions.length) * 100}%`;
    document.getElementById('question-text').innerText = item.question;
    const container = document.getElementById('options-container');
    container.innerHTML = "";
    const btn = document.getElementById('action-btn');
    btn.classList.add('hidden');

    if (item.type === "drag-drop") {
        item.statements.forEach((s, i) => {
            container.innerHTML += `<div class="row-item"><span>${s.text}</span>
                <select class="ans-sel" data-id="${i}"><option value="">Select...</option>
                <option value="True">True / Yes</option><option value="False">False / No</option></select></div>`;
        });
        btn.innerText = "Check Answer"; btn.classList.remove('hidden');
        btn.onclick = checkDragDrop;
    } else {
        item.options.forEach((opt, i) => {
            const b = document.createElement('button');
            b.className = "opt-btn";
            b.innerText = opt;
            b.onclick = () => handleChoice(i, b);
            container.appendChild(b);
        });
        if (item.correct.length > 1) {
            btn.innerText = "Submit Choices"; btn.classList.remove('hidden');
            btn.onclick = checkMultiple;
        }
    }
}

function handleChoice(idx, btn) {
    const item = questions[currentIdx];
    if (item.correct.length === 1) {
        finishStep(item.correct.includes(idx));
    } else {
        if (selectedMulti.includes(idx)) {
            selectedMulti = selectedMulti.filter(i => i !== idx);
            btn.style.background = "white";
        } else if (selectedMulti.length < item.correct.length) {
            selectedMulti.push(idx);
            btn.style.background = "#e8f0fe";
        }
    }
}

function checkDragDrop() {
    const sels = document.querySelectorAll('.ans-sel');
    let allC = true;
    sels.forEach((s, i) => {
        if (s.value !== questions[currentIdx].statements[i].correct) allC = false;
    });
    finishStep(allC);
}

function checkMultiple() {
    const item = questions[currentIdx];
    const isC = selectedMulti.length === item.correct.length && selectedMulti.every(v => item.correct.includes(v));
    finishStep(isC);
}

function finishStep(isCorrect) {
    let item = questions[currentIdx];
    if (isCorrect) score++;

    userResults.push({
        q: item.question,
        isCorrect: isCorrect,
        correctAnswer: getCorrectAnswerText(item)
    });

    const btn = document.getElementById('action-btn');
    btn.innerText = "Next Question"; btn.classList.remove('hidden');
    btn.onclick = () => {
        currentIdx++;
        if (currentIdx < questions.length) loadQuestion();
        else endQuiz();
    };
}

function getCorrectAnswerText(item) {
    if (item.type === "drag-drop") {
        return item.statements.map(s => `${s.text}: <b>${s.correct}</b>`).join("<br>");
    } else {
        return item.correct.map(idx => `<b>${item.options[idx]}</b>`).join(", ");
    }
}

function endQuiz() {
    clearInterval(timerInterval);
    document.getElementById('quiz-ui').classList.add('hidden');
    document.getElementById('result-screen').classList.remove('hidden');
    const p = Math.round((score / questions.length) * 100);
    document.getElementById('final-score').innerText = p + "%";
    document.getElementById('final-stats').innerText = `Total Score: ${score} / ${questions.length}`;
    
    const review = document.getElementById('review-area');
    review.innerHTML = "<h3>Review Your Answers:</h3>";
    userResults.forEach((r, i) => {
        review.innerHTML += `
            <div style="background:${r.isCorrect ? '#d4edda' : '#f8d7da'}; padding: 15px; margin-bottom: 15px; border-radius: 8px; text-align: left;">
                <div style="font-weight: bold;">Q${i+1}: ${r.q}</div>
                <div style="margin-top: 5px;">Status: <b>${r.isCorrect ? 'Correct' : 'Incorrect'}</b></div>
                <div style="margin-top: 8px; font-size: 0.9rem; border-top: 1px solid rgba(0,0,0,0.1); padding-top: 8px;">
                    Correct Answer: <br>${r.correctAnswer}
                </div>
            </div>`;
    });
}

loadQuestion();