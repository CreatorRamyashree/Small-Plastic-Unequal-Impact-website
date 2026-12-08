
const questions = [
    {
        question: "What are microplastics?",
        answers: [
            "Plastic pieces smaller than 5 mm",
            "Large plastic bottles",
            "Plastic bags",
            "Plastic containers"
        ],
        correct: 0,
        explanation: "Microplastics are tiny plastic pieces smaller than 5 millimetres."
    },
    {
        question: "Which of these is a common source of plastic pollution?",
        answers: [
            "Wooden furniture",
            "Single-use plastic packaging",
            "Fresh vegetables",
            "Cotton clothes"
        ],
        correct: 1,
        explanation: "Single-use packaging is often thrown away after a short time."
    },
    {
        question: "Where can plastic pollution be found?",
        answers: [
            "Only in oceans",
            "Only in cities",
            "In oceans, rivers, soil and other environments",
            "Only on beaches"
        ],
        correct: 2,
        explanation: "Plastic pollution can spread through many different environments."
    },
    {
        question: "How can plastic pollution affect coastal communities?",
        answers: [
            "By improving fishing",
            "By affecting fishing and tourism",
            "By increasing clean water",
            "By creating more farmland"
        ],
        correct: 1,
        explanation: "Polluted beaches and waters can affect fishing, tourism and local livelihoods."
    },
    {
        question: "Why might some communities experience more plastic waste?",
        answers: [
            "They have too many trees",
            "They have fewer waste collection services",
            "They have more schools",
            "They have less rainfall"
        ],
        correct: 1,
        explanation: "Limited waste collection and recycling can cause more plastic to accumulate."
    },
    {
        question: "How can plastic harm marine animals?",
        answers: [
            "By helping them find food",
            "By improving their habitats",
            "By trapping them or being mistaken for food",
            "By cleaning the ocean"
        ],
        correct: 2,
        explanation: "Marine animals can become trapped in plastic or mistake it for food."
    },
    {
        question: "Which group can face difficult working conditions when handling plastic waste?",
        answers: [
            "Waste pickers",
            "Tourists",
            "Athletes",
            "Musicians"
        ],
        correct: 0,
        explanation: "Waste pickers may work with poorly managed waste and need safer conditions."
    },
    {
        question: "What does environmental inequality mean?",
        answers: [
            "Everyone experiences the same environmental problems",
            "Some communities face greater environmental problems or have fewer resources",
            "Only animals are affected by pollution",
            "Plastic pollution only happens in rural areas"
        ],
        correct: 1,
        explanation: "Environmental inequality means environmental problems and resources are not shared equally."
    },
    {
        question: "Which action can help reduce plastic pollution?",
        answers: [
            "Throwing rubbish into rivers",
            "Using more disposable bags",
            "Reusing items and sorting waste correctly",
            "Leaving plastic on beaches"
        ],
        correct: 2,
        explanation: "Reusing items and sorting waste properly can help reduce plastic pollution."
    },
    {
        question: "Who is responsible for helping solve plastic pollution?",
        answers: [
            "Only individuals",
            "Only businesses",
            "Only governments",
            "Individuals, businesses and governments"
        ],
        correct: 3,
        explanation: "Solving plastic pollution requires shared responsibility and action."
    }
];

let currentQuestion = 0;
let score = 0;

const questionText = document.getElementById("questionText");
const answerButtons = document.getElementById("answerButtons");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("nextButton");
const restartButton = document.getElementById("restartButton");
const progressBar = document.getElementById("progressBar");
const questionNumber = document.getElementById("questionNumber");
const progressPercent = document.getElementById("progressPercent");
const resultArea = document.getElementById("resultArea");

function showQuestion() {

    const question = questions[currentQuestion];

    questionText.hidden = false;
    answerButtons.hidden = false;
    feedback.hidden = false;

    questionText.textContent = question.question;

    answerButtons.innerHTML = "";
    feedback.textContent = "";

    nextButton.disabled = true;
    nextButton.hidden = false;
    restartButton.hidden = true;
    resultArea.hidden = true;

    questionNumber.textContent =
        "Question " + (currentQuestion + 1) +
        " of " + questions.length;

    let progress =
        (currentQuestion / questions.length) * 100;

    progressBar.style.width = progress + "%";
    progressPercent.textContent = Math.round(progress) + "%";

    question.answers.forEach(function(answer, index) {

        const button = document.createElement("button");

        button.textContent = answer;

        button.addEventListener("click", function() {
            checkAnswer(index);
        });

        answerButtons.appendChild(button);
    });
}

function checkAnswer(selectedIndex) {

    const question = questions[currentQuestion];
    const buttons = answerButtons.querySelectorAll("button");

    buttons.forEach(function(button) {
        button.disabled = true;
    });

    if (selectedIndex === question.correct) {

        score++;

        buttons[selectedIndex].classList.add("correct");

        feedback.textContent =
            "Correct! " + question.explanation;

    } else {

        buttons[selectedIndex].classList.add("incorrect");

        buttons[question.correct].classList.add("correct");

        feedback.textContent =
            "Not quite! " + question.explanation;
    }

    nextButton.disabled = false;
}

function showResults() {

    questionText.hidden = true;
    answerButtons.innerHTML = "";
    answerButtons.hidden = true;
    feedback.hidden = true;
    nextButton.hidden = true;

    resultArea.hidden = false;
    restartButton.hidden = false;

    progressBar.style.width = "100%";
    progressPercent.textContent = "100%";

    questionNumber.textContent = "Quiz Completed!";

    document.getElementById("finalScore").textContent =
        "You scored " + score + " out of " + questions.length + "!";

    let message = "";

    if (score >= 8) {
        message = "Excellent work! You know a lot about plastic pollution.";
    } else if (score >= 5) {
        message = "Good effort! Keep learning about our environment.";
    } else {
        message = "Keep practising! Every small step helps you learn.";
    }

    document.getElementById("finalMessage").textContent = message;
}

nextButton.addEventListener("click", function() {

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
});

restartButton.addEventListener("click", function() {

    currentQuestion = 0;
    score = 0;

    showQuestion();
});

showQuestion();
