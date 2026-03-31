document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("start-btn");
  const nextBtn = document.getElementById("next-btn");
  const restartBtn = document.getElementById("restart-btn");
  const questionContainer = document.getElementById("question-container");
  const questionText = document.getElementById("question-text");
  const choicesList = document.getElementById("choice-list");
  const resultContainer = document.getElementById("result-container");
  const scoreDisplay = document.getElementById("score");

  const questions = [
    {
      question: "What does HTML stand for?",
      choices: [
        "Hyper Trainer Marking Language",
        "Hyper Text Markup Language",
        "Hyper Text Marketing Language",
        "Hyper Tool Multi Language",
      ],
      answer: 1,
    },
    {
      question: "Which language is used for styling web pages?",
      choices: ["HTML", "JScript", "CSS", "XML"],
      answer: 2,
    },
    {
      question: "Which is not a JavaScript framework/library?",
      choices: ["React", "Angular", "Django", "Vue"],
      answer: 2,
    },
    {
      question: "Inside which HTML element do we put JavaScript?",
      choices: ["<js>", "<script>", "<javascript>", "<code>"],
      answer: 1,
    },
    {
      question: "Which company developed React?",
      choices: ["Google", "Microsoft", "Meta (Facebook)", "Amazon"],
      answer: 2,
    },
    {
      question: "Which symbol is used for comments in JavaScript?",
      choices: ["<!-- -->", "//", "**", "##"],
      answer: 1,
    },
    {
      question: "Which method is used to print in console?",
      choices: ["print()", "console.log()", "log.console()", "echo()"],
      answer: 1,
    },
    {
      question: "Which keyword is used to declare a variable in JavaScript?",
      choices: ["var", "int", "string", "float"],
      answer: 0,
    },
    {
      question: "Which HTML tag is used to create a link?",
      choices: ["<link>", "<a>", "<href>", "<url>"],
      answer: 1,
    },
    {
      question: "Which CSS property is used to change text color?",
      choices: ["font-color", "text-color", "color", "background-color"],
      answer: 2,
    },
  ];

  let currentQuestionIndex = 0;
  let score = 0;

  startBtn.addEventListener('click', startQuiz)

  nextBtn.addEventListener('click', () => {
    currentQuestionIndex++
    if(currentQuestionIndex < questions.length){
        showQuestion()
    }else{
        showResult()
    }
  })

  function startQuiz(){
    startBtn.classList.add('hidden')
    resultContainer.classList.add('hidden')
    questionContainer.classList.remove('hidden')
    showQuestion()
  }


  function showQuestion(){
    nextBtn.classList.add('hidden')
    questionText.textContent = questions[currentQuestionIndex].question
    choicesList.innerHTML = ""
    questions[currentQuestionIndex].choices.forEach(choice => {
        const li = document.createElement("li")
        li.textContent = choice;
        li.addEventListener('click', () => selectAnswer(choice))
        choicesList.appendChild(li)
    })
  }

  function selectAnswer(choice){
    const correctAnswer = questions[currentQuestionIndex].answer
    if(choice === correctAnswer){
        score++
    }
    nextBtn.classList.remove('hidden')
  }



  function showResult(){
    questionContainer.classList.add('hidden')
    
  }
});
