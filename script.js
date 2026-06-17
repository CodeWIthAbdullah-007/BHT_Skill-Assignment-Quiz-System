const quizData = [
    { category: "HTML", difficulty: "Easy", q: "What does HTML stand for?", options: ["Hyper Trainer Marking Language", "Hyper Text Marketing Language", "Hyper Text Markup Language", "Hyper Text Markup Leveler"], answer: 2 },
    { category: "HTML", difficulty: "Easy", q: "Which HTML attribute is used to define inline styles?", options: ["styles", "class", "style", "font"], answer: 2 },
    { category: "HTML", difficulty: "Easy", q: "Which HTML element is used to specify a footer for a document?", options: ["bottom", "section", "footer", "foot"], answer: 2 },
    { category: "HTML", difficulty: "Easy", q: "What is the correct HTML element for the largest heading?", options: ["head", "h6", "h1", "heading"], answer: 2 },
    { category: "HTML", difficulty: "Medium", q: "Which character is used to indicate an end tag?", options: ["*", "/", "<", "^"], answer: 1 },
    { category: "HTML", difficulty: "Medium", q: "How can you make a numbered list in HTML?", options: ["ul", "list", "dl", "ol"], answer: 3 },
    { category: "HTML", difficulty: "Medium", q: "Which HTML element defines navigation links?", options: ["navigation", "nav", "navigate", "links"], answer: 1 },
    { category: "HTML", difficulty: "Hard", q: "What is the correct HTML for creating a hyperlink?", options: ["a url='...'", "a href='...'", "a>http://...", "link='...'"], answer: 1 },
    { category: "HTML", difficulty: "Hard", q: "Which doctype is correct for HTML5?", options: ["!DOCTYPE HTML5", "!DOCTYPE HTML", "!DOCTYPE html5", "DOCTYPE HTML5"], answer: 1 },
    { category: "HTML", difficulty: "Hard", q: "Which HTML element is used to display a scalar measurement?", options: ["meter", "measure", "gauge", "range"], answer: 0 },

    { category: "CSS", difficulty: "Easy", q: "What does CSS stand for?", options: ["Computer Style Sheets", "Creative Style Sheets", "Colorful Style Sheets", "Cascading Style Sheets"], answer: 3 },
    { category: "CSS", difficulty: "Easy", q: "Which property is used to change the background color?", options: ["color", "bgcolor", "background-color", "background"], answer: 2 },
    { category: "CSS", difficulty: "Easy", q: "How do you select an element with id 'demo'?", options: [".demo", "#demo", "demo", "*demo"], answer: 1 },
    { category: "CSS", difficulty: "Medium", q: "Which property is used to change the font of text?", options: ["font-style", "text-font", "font-family", "font-type"], answer: 2 },
    { category: "CSS", difficulty: "Medium", q: "Which CSS layout module is designed for 1D layouts?", options: ["Grid", "Flexbox", "Float", "Position"], answer: 1 },
    { category: "CSS", difficulty: "Medium", q: "Which value of position makes an element relative to the viewport?", options: ["relative", "absolute", "fixed", "static"], answer: 2 },
    { category: "CSS", difficulty: "Hard", q: "How do you make text bold in CSS?", options: ["font-weight: bold", "style: bold", "text: bold", "font: bold"], answer: 0 },
    { category: "CSS", difficulty: "Hard", q: "Which property is used to add space inside an element?", options: ["margin", "padding", "border", "spacing"], answer: 1 },
    { category: "CSS", difficulty: "Hard", q: "What is the default value of the position property?", options: ["relative", "fixed", "absolute", "static"], answer: 3 },
    { category: "CSS", difficulty: "Medium", q: "Which property changes the style of the text cursor?", options: ["cursor-style", "pointer", "cursor", "mouse"], answer: 2 },

    { category: "JavaScript", difficulty: "Easy", q: "Which keyword declares a block-scoped variable?", options: ["var", "let", "function", "static"], answer: 1 },
    { category: "JavaScript", difficulty: "Easy", q: "Which method adds an element to the end of an array?", options: ["push()", "pop()", "shift()", "unshift()"], answer: 0 },
    { category: "JavaScript", difficulty: "Easy", q: "How do you write a single-line comment?", options: ["<!-- -->", "// ", "# ", "* "], answer: 1 },
    { category: "JavaScript", difficulty: "Easy", q: "Which keyword is used to define a constant?", options: ["var", "let", "const", "static"], answer: 2 },
    { category: "JavaScript", difficulty: "Medium", q: "What is the result of typeof null?", options: ["null", "undefined", "object", "string"], answer: 2 },
    { category: "JavaScript", difficulty: "Medium", q: "Which operator is used for strict equality?", options: ["==", "===", "=", "!="], answer: 1 },
    { category: "JavaScript", difficulty: "Medium", q: "Which method parses a JSON string?", options: ["JSON.stringify()", "JSON.parse()", "JSON.toObject()", "parse.JSON()"], answer: 1 },
    { category: "JavaScript", difficulty: "Hard", q: "What is an IIFE?", options: ["Immediately Invoked Function Expression", "Internal Instance Function Execute", "If Else Function Execution", "Inline Indexed Function Element"], answer: 0 },
    { category: "JavaScript", difficulty: "Hard", q: "What does the map() method return?", options: ["A string", "A number", "A new array", "A boolean"], answer: 2 },
    { category: "JavaScript", difficulty: "Hard", q: "How do you check if a variable is an array?", options: ["typeof x == array", "x.isArray()", "Array.isArray(x)", "isArray(x)"], answer: 2 },

    { category: "General IT", difficulty: "Easy", q: "What does HTTP stand for?", options: ["HyperText Transfer Protocol", "HighText Transfer Protocol", "HyperText Transmission Protocol", "HyperTransfer Text Protocol"], answer: 0 },
    { category: "General IT", difficulty: "Easy", q: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Personal Unit", "Central Process Utility", "Control Processing Unit"], answer: 0 },
    { category: "General IT", difficulty: "Medium", q: "Which protocol is used to send emails?", options: ["HTTP", "FTP", "SMTP", "SSH"], answer: 2 },
    { category: "General IT", difficulty: "Medium", q: "What is the default port for HTTPS?", options: ["80", "21", "443", "8080"], answer: 2 },
    { category: "General IT", difficulty: "Hard", q: "What does API stand for?", options: ["Application Programming Interface", "Application Protocol Interface", "Automated Programming Interface", "Application Process Internal"], answer: 0 }
];

let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedCategory = null;
let selectedDifficulty = null;
let userAnswers = [];
let timerInterval = null;
let timeLeft = 900;

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const leaderboardScreen = document.getElementById("leaderboardScreen");
const categoryGrid = document.getElementById("categoryGrid");
const difficultyGrid = document.getElementById("difficultyGrid");
const startBtn = document.getElementById("startBtn");
const userNameInput = document.getElementById("userName");
const timerBox = document.getElementById("timerBox");
const timerText = document.getElementById("timerText");
const questionText = document.getElementById("questionText");
const optionsList = document.getElementById("optionsList");
const currentQNum = document.getElementById("currentQNum");
const totalQNum = document.getElementById("totalQNum");
const currentCat = document.getElementById("currentCat");
const progressFill = document.getElementById("progressFill");
const nextBtn = document.getElementById("nextBtn");
const quitBtn = document.getElementById("quitBtn");
const reviewBtn = document.getElementById("reviewBtn");
const restartBtn = document.getElementById("restartBtn");
const reviewSection = document.getElementById("reviewSection");
const showLeaderboardBtn = document.getElementById("showLeaderboardBtn");
const leaderboardFromResultBtn = document.getElementById("leaderboardFromResultBtn");
const backHomeBtn = document.getElementById("backHomeBtn");
const leaderboardTable = document.getElementById("leaderboardTable");

function initCategories() {
    const categories = [...new Set(quizData.map(q => q.category))];
    const icons = {
        "HTML": "fa-brands fa-html5",
        "CSS": "fa-brands fa-css3-alt",
        "JavaScript": "fa-brands fa-js",
        "General IT": "fa-solid fa-network-wired"
    };

    categories.forEach(cat => {
        const count = quizData.filter(q => q.category === cat).length;
        const card = document.createElement("div");
        card.className = "category-card";
        card.innerHTML = `
            <i class="${icons[cat] || 'fa-solid fa-question'}"></i>
            <h4>${cat}</h4>
            <span>${count} Questions</span>
        `;
        card.addEventListener("click", () => {
            document.querySelectorAll(".category-card").forEach(c => c.classList.remove("selected"));
            card.classList.add("selected");
            selectedCategory = cat;
            checkStartReady();
        });
        categoryGrid.appendChild(card);
    });

    document.querySelectorAll(".difficulty-card").forEach(card => {
        card.addEventListener("click", () => {
            document.querySelectorAll(".difficulty-card").forEach(c => c.classList.remove("selected"));
            card.classList.add("selected");
            selectedDifficulty = card.dataset.difficulty;
            checkStartReady();
        });
    });
}

function checkStartReady() {
    if (selectedCategory && selectedDifficulty) {
        startBtn.disabled = false;
    }
}

function startQuiz() {
    let availableQuestions = quizData.filter(q => q.category === selectedCategory);

    if (selectedDifficulty !== "Mixed") {
        availableQuestions = availableQuestions.filter(q => q.difficulty === selectedDifficulty);
    }

    if (availableQuestions.length === 0) {
        alert("No questions available for this selection. Please choose another combination.");
        return;
    }

    currentQuestions = [...availableQuestions].sort(() => Math.random() - 0.5).slice(0, Math.min(10, availableQuestions.length));

    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    timeLeft = 900;

    startScreen.classList.remove("active");
    leaderboardScreen.classList.remove("active");
    quizScreen.classList.add("active");
    timerBox.style.display = "flex";

    totalQNum.textContent = currentQuestions.length;
    currentCat.textContent = selectedCategory;

    startTimer();
    loadQuestion();
}

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        let minutes = Math.floor(timeLeft / 60);
        let seconds = timeLeft % 60;
        timerText.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

        if (timeLeft <= 60) {
            timerBox.classList.add("warning");
        }

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            endQuiz();
        }
    }, 1000);
}

function loadQuestion() {
    nextBtn.disabled = true;
    nextBtn.innerHTML = currentQuestionIndex === currentQuestions.length - 1 ? 'Finish <i class="fa-solid fa-check"></i>' : 'Next <i class="fa-solid fa-chevron-right"></i>';

    let q = currentQuestions[currentQuestionIndex];
    currentQNum.textContent = currentQuestionIndex + 1;
    questionText.textContent = q.q;

    let progress = ((currentQuestionIndex) / currentQuestions.length) * 100;
    progressFill.style.width = `${progress}%`;

    optionsList.innerHTML = "";
    let letters = ['A', 'B', 'C', 'D'];

    q.options.forEach((opt, index) => {
        let div = document.createElement("div");
        div.className = "option";
        div.innerHTML = `<div class="marker">${letters[index]}</div> <div>${opt}</div>`;
        div.addEventListener("click", () => selectOption(div, index));
        optionsList.appendChild(div);
    });
}

function selectOption(element, index) {
    document.querySelectorAll(".option").forEach(opt => {
        opt.classList.remove("selected");
        opt.style.pointerEvents = "none";
    });
    element.classList.add("selected");

    let correctIndex = currentQuestions[currentQuestionIndex].answer;
    let optionsElements = document.querySelectorAll(".option");

    if (index === correctIndex) {
        element.classList.add("correct");
        score++;
    } else {
        element.classList.add("wrong");
        optionsElements[correctIndex].classList.add("correct");
    }

    userAnswers.push({
        question: currentQuestions[currentQuestionIndex].q,
        selected: index,
        correct: correctIndex,
        options: currentQuestions[currentQuestionIndex].options
    });

    nextBtn.disabled = false;
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuestions.length) {
        loadQuestion();
    } else {
        progressFill.style.width = "100%";
        endQuiz();
    }
}

function endQuiz() {
    clearInterval(timerInterval);
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");
    timerBox.style.display = "none";

    document.getElementById("resultScore").textContent = score;
    document.getElementById("resultTotal").textContent = `/ ${currentQuestions.length}`;

    let percentage = (score / currentQuestions.length) * 100;
    let circle = document.getElementById("resultCircle");
    let msg = document.getElementById("resultMsg");
    let sub = document.getElementById("resultSub");
    let name = userNameInput.value.trim() || "Guest";

    circle.classList.remove("good", "avg", "bad");

    if (percentage >= 70) {
        circle.classList.add("good");
        msg.textContent = `Excellent ${name}!`;
        sub.textContent = "You have a strong understanding of this topic.";
    } else if (percentage >= 40) {
        circle.classList.add("avg");
        msg.textContent = `Good Effort ${name}!`;
        sub.textContent = "You are on the right track, keep practicing.";
    } else {
        circle.classList.add("bad");
        msg.textContent = `Needs Improvement ${name}`;
        sub.textContent = "We recommend reviewing the fundamentals and trying again.";
    }

    saveToLeaderboard(name, score, currentQuestions.length, selectedCategory, selectedDifficulty);
}

function showReview() {
    reviewSection.style.display = "block";
    reviewSection.innerHTML = "<h3>Answer Analysis</h3>";

    userAnswers.forEach((ans, i) => {
        let item = document.createElement("div");
        item.className = `review-item ${ans.selected === ans.correct ? 'correct-item' : 'wrong-item'}`;
        let selectedText = ans.options[ans.selected];
        let correctText = ans.options[ans.correct];

        item.innerHTML = `
            <p>${i + 1}. ${ans.question}</p>
            <div class="review-answer ${ans.selected === ans.correct ? 'correct' : 'wrong'}">
                <i class="fa-solid ${ans.selected === ans.correct ? 'fa-check' : 'fa-xmark'}"></i> Your Answer: ${selectedText}
            </div>
            ${ans.selected !== ans.correct ? `<div class="review-answer correct"><i class="fa-solid fa-check"></i> Correct Answer: ${correctText}</div>` : ''}
        `;
        reviewSection.appendChild(item);
    });

    reviewBtn.style.display = "none";
}

function restartQuiz() {
    resultScreen.classList.remove("active");
    startScreen.classList.add("active");
    reviewSection.style.display = "none";
    reviewSection.innerHTML = "";
    reviewBtn.style.display = "inline-flex";
    document.querySelectorAll(".category-card").forEach(c => c.classList.remove("selected"));
    document.querySelectorAll(".difficulty-card").forEach(c => c.classList.remove("selected"));
    userNameInput.value = "";
    selectedCategory = null;
    selectedDifficulty = null;
    startBtn.disabled = true;
    timerBox.classList.remove("warning");
    timerText.textContent = "15:00";
}

function quitQuiz() {
    if (confirm("Are you sure you want to quit the quiz? Your progress will be lost.")) {
        clearInterval(timerInterval);
        restartQuiz();
    }
}

function saveToLeaderboard(name, score, total, category, difficulty) {
    let leaderboard = JSON.parse(localStorage.getItem("proassess_leaderboard")) || [];
    leaderboard.push({
        name: name,
        score: score,
        total: total,
        category: category,
        difficulty: difficulty,
        date: new Date().toLocaleDateString()
    });
    leaderboard.sort((a, b) => (b.score / b.total) - (a.score / a.total));
    localStorage.setItem("proassess_leaderboard", JSON.stringify(leaderboard));
}

function renderLeaderboard() {
    let leaderboard = JSON.parse(localStorage.getItem("proassess_leaderboard")) || [];
    leaderboardTable.innerHTML = "";

    if (leaderboard.length === 0) {
        leaderboardTable.innerHTML = `<div class="empty-leaderboard"><i class="fa-solid fa-trophy" style="font-size:40px; margin-bottom:10px; display:block;"></i>No scores yet. Be the first to take the quiz!</div>`;
        return;
    }

    let header = document.createElement("div");
    header.className = "leaderboard-row header";
    header.innerHTML = `
        <span>#</span>
        <span>Name</span>
        <span>Score</span>
        <span class="hide-mobile">Cat</span>
        <span>Diff</span>
    `;
    leaderboardTable.appendChild(header);

    leaderboard.slice(0, 10).forEach((entry, index) => {
        let row = document.createElement("div");
        row.className = `leaderboard-row rank-${index + 1}`;
        row.innerHTML = `
            <span>${index + 1}</span>
            <span>${entry.name}</span>
            <span>${entry.score}/${entry.total}</span>
            <span class="hide-mobile">${entry.category}</span>
            <span>${entry.difficulty}</span>
        `;
        leaderboardTable.appendChild(row);
    });
}

function showLeaderboard() {
    startScreen.classList.remove("active");
    resultScreen.classList.remove("active");
    leaderboardScreen.classList.add("active");
    renderLeaderboard();
}

function backHome() {
    leaderboardScreen.classList.remove("active");
    startScreen.classList.add("active");
}

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
quitBtn.addEventListener("click", quitQuiz);
reviewBtn.addEventListener("click", showReview);
restartBtn.addEventListener("click", restartQuiz);
showLeaderboardBtn.addEventListener("click", showLeaderboard);
leaderboardFromResultBtn.addEventListener("click", showLeaderboard);
backHomeBtn.addEventListener("click", backHome);

initCategories();