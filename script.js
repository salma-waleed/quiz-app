const startBtn = document.getElementById("startBtn");
const container = document.getElementById("container");
let quizContainer = document.getElementById("quizContainer");
let nextBtn;

startBtn.addEventListener("click", () => {
    container.style.display = 'block'
    startBtn.style.display = 'none'
});

const questions = [
    {
        id: 1,
        que: "What is the term for the study of the human mind and behavior?",
        ans: [
            { txt: "Sociology", correct: false },
            { txt: "Psychology", correct: true },
            { txt: "Anthropology", correct: false },
            { txt: "Neurology", correct: false }
        ]
    },
    {
        id: 2,
        que: "Which psychological need is at the top of Maslow's hierarchy of needs?",
        ans: [
            { txt: "Safety", correct: false },
            { txt: "Self-actualization", correct: true },
            { txt: "Love and belonging", correct: false },
            { txt: "Esteem", correct: false }
        ]
    },
    {
        id: 3,
        que: "What is the term for the ability to understand and manage your own emotions?",
        ans: [
            { txt: "Emotional Intelligence", correct: true },
            { txt: "Cognitive Dissonance", correct: false },
            { txt: "Self-esteem", correct: false },
            { txt: "Personality", correct: false }
        ]
    },
    {
        id: 4,
        que: "Which of the following is a technique used to reduce stress and increase mindfulness?",
        ans: [
            { txt: "Rumination", correct: false },
            { txt: "Meditation", correct: true },
            { txt: "Multitasking", correct: false },
            { txt: "Overthinking", correct: false }
        ]
    },
    {
        id: 5,
        que: "What does 'self-awareness' primarily involve?",
        ans: [
            { txt: "Knowing your strengths and weaknesses", correct: true },
            { txt: "Controlling others' emotions", correct: false },
            { txt: "Ignoring negative feedback", correct: false },
            { txt: "Always being happy", correct: false }
        ]
    },
    {
        id: 6,
        que: "Which psychologist is known as the father of psychoanalysis?",
        ans: [
            { txt: "Carl Jung", correct: false },
            { txt: "Sigmund Freud", correct: true },
            { txt: "Abraham Maslow", correct: false },
            { txt: "B.F. Skinner", correct: false }
        ]
    },
    {
        id: 7,
        que: "What is the main goal of cognitive-behavioral therapy (CBT)?",
        ans: [
            { txt: "To explore childhood memories", correct: false },
            { txt: "To change negative thought patterns", correct: true },
            { txt: "To enhance physical fitness", correct: false },
            { txt: "To improve IQ", correct: false }
        ]
    }
];


let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {

    quizContainer.innerHTML = `
        <h2 class="ques">${currentQuestionIndex + 1} / ${questions.length} ${questions[currentQuestionIndex].que}</h2>
        <div class="answers">
            <button class="ans">${questions[currentQuestionIndex].ans[0].txt}</button>
            <button class="ans">${questions[currentQuestionIndex].ans[1].txt}</button>
            <button class="ans">${questions[currentQuestionIndex].ans[2].txt}</button>
            <button class="ans">${questions[currentQuestionIndex].ans[3].txt}</button>
        </div>

        <button class="next" id="nextBtn">Next</button>
    `;

    const nextBtn = document.getElementById("nextBtn")
    const answers = document.querySelectorAll(".ans")
    nextBtn.style.display = 'none'

    answers.forEach((btn, index) => {
        btn.addEventListener("click", () => {
            let trueChoise = questions[currentQuestionIndex].ans.find(e => e.correct == true);
            let choise = questions[currentQuestionIndex].ans[index].correct;


            if (choise) {
                score++;
                btn.style.backgroundColor = 'green';
            } else {
                btn.style.backgroundColor = 'red';
                answers.forEach(button => {
                    if (button.innerText === trueChoise.txt) {
                        button.style.backgroundColor = 'green';
                    }
                });
            }

            answers.forEach(btn => {
                btn.disabled = true;
                btn.classList.add("disabled");
            })

            nextBtn.style.display = 'block'
        });
    });

    nextBtn.addEventListener("click", handleNext);

}


function handleNext() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        startQuiz()
    } else {
        showResult();
    }
};

function showResult() {
    quizContainer.innerHTML = `
        <h2 class="ques">Your Score Is ${score} / ${questions.length}</h2>
        <button class="next" id="restart">Try Again</button>
    `;

    const restartBtn = document.getElementById("restart");
    restartBtn.style.display = "block";
    restartBtn.addEventListener("click", () => {
        currentQuestionIndex = 0;
        score = 0;

        startQuiz();
    })
};


startQuiz();


