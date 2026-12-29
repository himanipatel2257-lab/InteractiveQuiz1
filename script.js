let questions = [
    {
        question: "1. What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        correct: 0
    },
    {
        question: "2. Which language is used for styling web pages?",
        answers: ["HTML", "CSS", "Java", "Python"],
        correct: 1
    },
    {
        question: "3. Which language is used for web interactivity?",
        answers: ["C", "Java", "JavaScript", "PHP"],
        correct: 2
    },
    {
        question: "4. What does CSS stand for?",
        answers: [
            "Computer Style Sheet",
            "Creative Style System",
            "Cascading Style Sheets",
            "Color Style Sheet"
        ],
        correct: 2
    },
    {
        question: "5. Which tag is used for a paragraph in HTML?",
        answers: ["<h1>", "<p>", "<br>", "<img>"],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function showQuestion() {
    answered = false;

    let q = questions[currentQuestion];

    document.getElementById("question").innerText = q.question;
    document.getElementById("result").innerText = "";
    document.getElementById("nextBtn").style.display = "none";

    q.answers.forEach((answer, index) => {
        let btn = document.getElementById("option" + index);
        btn.innerText = answer;
        btn.disabled = false;
        btn.style.background = "white";
    });
}

function checkAnswer(selected) {
    if (answered) return;

    answered = true;

    let correct = questions[currentQuestion].correct;

    if (selected === correct) {
        score++;
        document.getElementById("result").innerText = "Correct Answer!";
    } else {
        document.getElementById("result").innerText =
            "Wrong Answer! Correct: " + questions[currentQuestion].answers[correct];
    }

    for (let i = 0; i < 4; i++) {
        let btn = document.getElementById("option" + i);
        btn.disabled = true;

        if (i === correct) {
            btn.style.background = "#b7f7c1";
        } else if (i === selected) {
            btn.style.background = "#ffbaba";
        }
    }

    document.getElementById("nextBtn").style.display = "block";
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        document.getElementById("quiz").style.display = "none";
        document.getElementById("score").innerText =
            "Quiz Completed! Your Score: " + score + " / " + questions.length;
    }
}

showQuestion();