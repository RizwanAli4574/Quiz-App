let questions = [
  {
    question: "How many continents are there in the world?",
    options: ["3", "5", "7", "9"],
    answer: "7",
  },

  {
    question: "Which continent is Pakistan in?",
    options: ["Asia", "Europe", "Antarctica", "North America"],
    answer: "Asia",
  },

  {
    question: "Which city is the capital of Pakistan?",
    options: ["Lahore", "Islamabad", "Karachi", "Gujrat"],
    answer: "Islamabad",
  },

  {
    question: "What is the national game of Pakistan?",
    options: ["Basketball", "Cricket", "Golf", "Hockey"],
    answer: "Hockey",
  },

  {
    question: "What is the national fruit of Pakistan?",
    options: ["Mango", "Banana", "Peach", "Apple"],
    answer: "Mango",
  },

  {
    question: "How many provinces are there in Pakistan?",
    options: ["3", "5", "7", "4"],
    answer: "4",
  },

  {
    question: "Which is the largest province of Pakistan by area?",
    options: ["Punjab", "Sindh", "Balochistan", "KPK"],
    answer: "Balochistan",
  },

  {
    question: "How many rivers flow in Pakistan?",
    options: ["6", "5", "7", "4"],
    answer: "6",
  },

  {
    question: "What is Pakistan's National Day?",
    options: ["14 Aug", "23 March", "25 Dec", "09 Nov"],
    answer: "23 March",
  },

  {
    question: "Who was the founder of Pakistan?",
    options: ["Allama Iqbal", "Quaid-e-Azam", "Liaquat Ali Khan", "Sir Syed Ahmed Khan"],
    answer: "Quaid-e-Azam",
  },
];

let startBtn = document.getElementById("start-btn")
let quizBox = document.getElementById("quiz-box")
let questionEl = document.getElementById("question")
let optionsEl = document.getElementById("options")
let nextBtn = document.getElementById("next-btn")
let resultScreen = document.getElementById("result-screen")
let scoreEl = document.getElementById("score")
let restartBtn = document.getElementById("restart-btn")

let currentIndex = 0;
let score = 0;

startBtn.addEventListener("click" , () => {
    document.getElementById("start-screen").style.display = "none"
    quizBox.style.display = "block";
    currentIndex = 0;
    score = 0;
    showQuestion()
});

function showQuestion(){
    let currentQuestion = questions[currentIndex];
    questionEl.innerText = currentQuestion.question;

    optionsEl.innerHTML = "";
    nextBtn.style.display = "none";

    currentQuestion.options.forEach((opt)=>{
        let btn = document.createElement("button");
        btn.innerText = opt;
        btn.addEventListener("click", ()=> {
            selectAnswer(btn , currentQuestion.answer)
        });
        optionsEl.appendChild(btn);
    });
}

function selectAnswer(btn, correctAnswer){
  if (btn.innerText === correctAnswer){
    btn.style.background = "green"
    score++
  } else  {
    btn.style.background = "red"
  }

  let allBtns = optionsEl.querySelectorAll("button");
  allBtns.forEach( (b) => (b.disabled = true));

  nextBtn.style.display = "block"
}

nextBtn.addEventListener("click", () => {
    currentIndex++

    if(currentIndex < questions.length) {
        showQuestion()
    } else {
        showResult()
    }
})

function showResult(){
    quizBox.style.display = "none";
    resultScreen.style.display = "block"
   scoreEl.innerText = `Your Score: ${score} / ${questions.length}`
}

restartBtn.addEventListener("click" , ()=> {
    resultScreen.style.display = "none";
    document.getElementById("start-screen").style.display = "block";
})