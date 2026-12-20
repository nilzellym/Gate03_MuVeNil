// Each question comes from a fact in the educational page.
const questionBank = [
    {
        "category": "BRAZILIAN NATURE",
        "question": "What is the largest tropical rainforest in the world?",
        "answers": [
            "Amazon",
            "Congo",
            "Daintree",
            "Black Forest"
        ],
        "correct": 0,
        "explanation": "The Amazon is the largest tropical rainforest in the world."
    },
    {
        "category": "BRAZILIAN NATURE",
        "question": "Which Brazilian region is known for its vast tropical wetlands?",
        "answers": [
            "Pantanal",
            "Cerrado",
            "Atlantic Forest",
            "Caatinga"
        ],
        "correct": 0,
        "explanation": "The Pantanal is one of the world's largest tropical wetlands."
    },
    {
        "category": "BRAZILIAN NATURE",
        "question": "Which Brazilian biome is a tropical savanna?",
        "answers": [
            "Cerrado",
            "Pantanal",
            "Amazon",
            "Atlantic Forest"
        ],
        "correct": 0,
        "explanation": "The Cerrado is a tropical savanna rich in biodiversity."
    },
    {
        "category": "BRAZILIAN NATURE",
        "question": "Which Brazilian forest was highlighted for its many unique species?",
        "answers": [
            "Atlantic Forest",
            "Black Forest",
            "Sherwood Forest",
            "Taiga"
        ],
        "correct": 0,
        "explanation": "The Atlantic Forest is home to many unique species."
    },
    {
        "category": "BRAZILIAN WILDLIFE",
        "question": "What is the largest rodent in the world?",
        "answers": [
            "Capybara",
            "Beaver",
            "Squirrel",
            "Hamster"
        ],
        "correct": 0,
        "explanation": "Capybaras are the largest rodents in the world."
    },
    {
        "category": "BRAZILIAN WILDLIFE",
        "question": "What is the largest wild cat in the Americas?",
        "answers": [
            "Jaguar",
            "Puma",
            "Ocelot",
            "Bobcat"
        ],
        "correct": 0,
        "explanation": "The jaguar is the largest wild cat in the Americas."
    },
    {
        "category": "BRAZILIAN WILDLIFE",
        "question": "Which birds are famous for their colorful beaks?",
        "answers": [
            "Toucans",
            "Penguins",
            "Owls",
            "Eagles"
        ],
        "correct": 0,
        "explanation": "Toucans are famous for their colorful beaks."
    },
    {
        "category": "BRAZILIAN WILDLIFE",
        "question": "Which of these primates is native to Brazil?",
        "answers": [
            "Golden lion tamarin",
            "Gorilla",
            "Orangutan",
            "Bonobo"
        ],
        "correct": 0,
        "explanation": "Golden lion tamarins are native to Brazil."
    },
    {
        "category": "BRAZILIAN LANDMARKS",
        "question": "Which Brazilian landmark is one of the New Seven Wonders of the World?",
        "answers": [
            "Christ the Redeemer",
            "Sugarloaf Mountain",
            "Iguaçu Falls",
            "Maracanã Stadium"
        ],
        "correct": 0,
        "explanation": "Christ the Redeemer is one of the New Seven Wonders of the World."
    },
    {
        "category": "BRAZILIAN LANDMARKS",
        "question": "In which city is Sugarloaf Mountain located?",
        "answers": [
            "Rio de Janeiro",
            "São Paulo",
            "Brasília",
            "Salvador"
        ],
        "correct": 0,
        "explanation": "Sugarloaf Mountain is in Rio de Janeiro."
    },
    {
        "category": "BRAZILIAN LANDMARKS",
        "question": "What is the capital of Brazil?",
        "answers": [
            "Brasília",
            "Rio de Janeiro",
            "Recife",
            "Salvador"
        ],
        "correct": 0,
        "explanation": "Brasília is the capital of Brazil."
    },
    {
        "category": "BRAZILIAN LANDMARKS",
        "question": "Which Brazilian destination is famous for its dunes and lagoons?",
        "answers": [
            "Lençóis Maranhenses",
            "Pantanal",
            "Sugarloaf Mountain",
            "Atlantic Forest"
        ],
        "correct": 0,
        "explanation": "Lençóis Maranhenses is famous for its dunes and lagoons."
    },
    {
        "category": "BRAZILIAN CULTURE",
        "question": "What is the official language of Brazil?",
        "answers": [
            "Portuguese",
            "Spanish",
            "French",
            "English"
        ],
        "correct": 0,
        "explanation": "Portuguese is the official language of Brazil."
    },
    {
        "category": "BRAZILIAN CULTURE",
        "question": "Which traditional Brazilian sweet is made with chocolate?",
        "answers": [
            "Brigadeiro",
            "Pão de queijo",
            "Tapioca",
            "Farofa"
        ],
        "correct": 0,
        "explanation": "Brigadeiro is a traditional Brazilian chocolate sweet."
    },
    {
        "category": "BRAZILIAN CULTURE",
        "question": "Which of these is a Brazilian musical style?",
        "answers": [
            "Samba",
            "Tango",
            "Flamenco",
            "Waltz"
        ],
        "correct": 0,
        "explanation": "Samba is a Brazilian musical style."
    },
    {
        "category": "BRAZILIAN CULTURE",
        "question": "What is the traditional Brazilian cheese bread called?",
        "answers": [
            "Pão de queijo",
            "Brigadeiro",
            "Feijoada",
            "Coxinha"
        ],
        "correct": 0,
        "explanation": "Pão de queijo is a traditional Brazilian cheese bread."
    },
    {
        "category": "BRAZILIAN CULTURE",
        "question": "Which Brazilian practice combines music, dance and martial arts?",
        "answers": [
            "Capoeira",
            "Samba",
            "Judo",
            "Flamenco"
        ],
        "correct": 0,
        "explanation": "Capoeira combines music, dance and martial arts."
    }
];

let questions = [];

// Shuffle a copy so the original bank stays unchanged.
function shuffle(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = copy[i];
        copy[i] = copy[j];
        copy[j] = temp;
    }
    return copy;
}

// Remember the previous adventure.
let previousQuestions = [];
try {
    const saved = JSON.parse(localStorage.getItem("beyondBrazilLastEight2026") || "[]");
    if (Array.isArray(saved)) previousQuestions = saved;
} catch (error) {
    // Storage may be unavailable when opening a local HTML file.
}

// Select two unused questions from each category.
function chooseQuestions() {
    const categories = ["BRAZILIAN NATURE", "BRAZILIAN WILDLIFE",
        "BRAZILIAN LANDMARKS", "BRAZILIAN CULTURE"];
    let chosen = [];

    for (const category of categories) {
        const pool = questionBank.filter(item => item.category === category);
        const unused = pool.filter(item => !previousQuestions.includes(item.question));
        const available = unused.length >= 2 ? unused : pool;
        chosen = chosen.concat(shuffle(available).slice(0, 2));
    }

    previousQuestions = chosen.map(item => item.question);
    try {
        localStorage.setItem("beyondBrazilLastEight2026", JSON.stringify(previousQuestions));
    } catch (error) {
        // In-memory history still works for Play Again.
    }

    return shuffle(chosen).map(item => {
        const correctAnswer = item.answers[item.correct];
        const options = shuffle(item.answers);
        return { ...item, answers: options, correct: options.indexOf(correctAnswer) };
    });
}

const welcomeScreen = document.getElementById("welcomeScreen");
const gameScreen = document.getElementById("gameScreen");
const resultScreen = document.getElementById("resultScreen");
const answers = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("nextQuestion");
const questionText = document.getElementById("question");
let currentQuestion = 0;
let lives = 3;
let score = 0;
let answered = false;
let pendingQuestions = null;

function startGame() {
    questions = pendingQuestions || chooseQuestions();
    pendingQuestions = null;
    currentQuestion = 0;
    lives = 3;
    score = 0;
    if (resultScreen.open) resultScreen.close();
    welcomeScreen.hidden = true;
    gameScreen.hidden = false;
    showQuestion();
    gameScreen.scrollIntoView({ block: "start" });
}

function updateGame() {
    let hearts = "";
    for (let i = 0; i < 3; i++) {
        if (i < lives) hearts += "♥ ";
        else hearts += "♡ ";
    }
    document.getElementById("lives").innerText = hearts;
    document.getElementById("score").innerText = score;
    document.getElementById("questionNumber").innerText = (currentQuestion + 1) + " / " + questions.length;
    const completed = currentQuestion + (answered ? 1 : 0);
    const progress = document.getElementById("progressBar");
    if (progress.tagName === "PROGRESS") {
        progress.max = questions.length;
        progress.value = completed;
    } else {
        progress.style.width = (completed / questions.length * 100) + "%";
    }
}

function showQuestion() {
    answered = false;
    const item = questions[currentQuestion];
    questionText.innerText = item.question;
    document.getElementById("category").innerText = item.category;
    answers.innerHTML = "";
    feedback.innerText = "";
    feedback.className = "";
    nextButton.hidden = true;
    for (let i = 0; i < item.answers.length; i++) {
        const button = document.createElement("button");
        button.innerText = item.answers[i];
        button.classList.add("answer");
        button.addEventListener("click", function () { checkAnswer(i, button); });
        answers.appendChild(button);
    }
    updateGame();
    questionText.focus({ preventScroll: true });
}

function checkAnswer(selected, button) {
    if (answered) return;
    earnGateStamp("brasil");
    answered = true;
    const item = questions[currentQuestion];
    const buttons = answers.querySelectorAll("button");
    for (let i = 0; i < buttons.length; i++) buttons[i].disabled = true;
    if (selected === item.correct) {
        score += 10;
        feedback.className = "success";
        feedback.innerText = "Correct! +10 points. " + item.explanation;
    } else {
        lives--;
        button.classList.add("incorrect");
        feedback.className = "failure";
        feedback.innerText = "You lost one life. " + item.explanation;
    }
    buttons[item.correct].classList.add("correct");
    updateGame();
    nextButton.hidden = false;
    if (lives === 0 || currentQuestion === questions.length - 1) nextButton.innerText = "See Result";
    else nextButton.innerText = "Next Question";
    nextButton.focus({ preventScroll: true });
}

function nextQuestion() {
    if (!answered) return;
    if (lives === 0 || currentQuestion === questions.length - 1) finishGame();
    else { currentQuestion++; showQuestion(); }
}

function finishGame() {
    nextButton.hidden = true;
    const won = lives > 0;
    document.getElementById("resultTitle").innerText = won ? "Parabéns!" : "Adventure incomplete!";
    document.getElementById("resultMessage").innerText = won ? "Congratulations! You have completed your Brazilian adventure." : "Discover more of Brazil and try again!";
    document.getElementById("passport").hidden = !won;
    document.getElementById("passportScore").innerText = score + " points";
    document.getElementById("finalScore").innerText = "Final score: " + score + " / " + (questions.length * 10) + " points";
    resultScreen.showModal();
}

document.getElementById("startGame").addEventListener("click", startGame);
nextButton.addEventListener("click", nextQuestion);
document.getElementById("playAgain").addEventListener("click", startGame);
resultScreen.addEventListener("cancel", function (event) { event.preventDefault(); });

// Returning through browser history opens a fresh adventure.
window.addEventListener("pageshow", function (event) {
    if (event.persisted) {
        if (resultScreen.open) resultScreen.close();
        pendingQuestions = null;
        gameScreen.hidden = true;
        welcomeScreen.hidden = false;
    }
});
