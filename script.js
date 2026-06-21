const quiz = [
{
    question: "What does HTML stand for?",
    options: [
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Hyper Transfer Markup Language",
        "None"
    ],
    answer: 0
},
{
    question: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "Python", "Java"],
    answer: 1
},
{
    question: "Which language is used for web interactivity?",
    options: ["C", "Java", "JavaScript", "Python"],
    answer: 2
}
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    const q = quiz[currentQuestion];

    document.getElementById("question").innerText = q.question;

    let optionsHTML = "";
    q.options.forEach((option, index) => {
        optionsHTML += `
        <label>
            <input type="radio" name="option" value="${index}">
            ${option}
        </label><br><br>`;
    });

    document.getElementById("options").innerHTML = optionsHTML;
}

function nextQuestion() {
    let selected = document.querySelector('input[name="option"]:checked');

    if(selected){
        if(Number(selected.value) === quiz[currentQuestion].answer){
            score++;
        }
    }

    currentQuestion++;

    if(currentQuestion < quiz.length){
        loadQuestion();
    } else {
        document.getElementById("quiz-box").style.display = "none";
        document.getElementById("result").innerHTML =
            `Quiz Completed!<br>Your Score: ${score}/${quiz.length}`;
    }
}

loadQuestion();