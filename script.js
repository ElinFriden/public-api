const select = document.querySelector("#dropMenu");

const div = document.querySelector(".questions");

let questions = [];

let currentIndex = 0;

// början av funktionen som hämtar api-url och skapar och sätter ut elementen för frågor och svar
async function getQuiz() {
  div.innerHTML = "";
  const category = select.value;
  const quizUrl = `https://opentdb.com/api.php?amount=10&category=${category}&difficulty=easy&type=multiple&encode=url3986`;

  try {
    const response = await fetch(quizUrl);

    if (!response.ok) {
      throw new Error("The server said error");
    }

    const quiz = await response.json();

    questions = quiz.results;
    currentIndex = 0;
    showQuestion();
  } catch (error) {
    console.error(error);
    div.innerHTML = "Something went wrong, try again";
  }
}

//funktion för att visa en fråga åt gången

function showQuestion() {
  div.innerHTML = "";

  const item = questions[currentIndex];

  const paragraph = document.createElement("p");
  paragraph.textContent = item.question;
  paragraph.textContent = decodeURIComponent(item.question);
  paragraph.classList.add("question");
  div.appendChild(paragraph);

  // hämta ut rätt och fel svar eftersom de ligger på olika ställen i arrayen. spread-operator (...) för att
  // dela upp arrayen med fel svar så alla svar blir egna element och får egna knappar

  const allAnswers = [...item.incorrect_answers, item.correct_answer];

  // function för att få svarsalternativen i olika ordning

  allAnswers.sort(function () {
    return 0.5 - Math.random();
  });

  // skapa knappar för alla svarsalternativ

  allAnswers.forEach((option) => {
    const answerBtn = document.createElement("button");
    answerBtn.textContent = decodeURIComponent(option);
    answerBtn.classList.add("button");

    // klicka för att gå vidare till nästa fråga

    answerBtn.addEventListener("click", () => {
      const allButtons = document.querySelectorAll(".button");

      allButtons.forEach((btn) => {
        btn.disabled = true;
        if (btn.textContent === decodeURIComponent(item.correct_answer)) {
          btn.classList.add("correct");
        } else {
          btn.classList.add("wrong");
        }
      });

      setTimeout(nextQuestion, 20);
    });

    div.appendChild(answerBtn);
  });
}

// gömma startsidan när start-knappen klickas, visa första frågan
const startBtn = document.querySelector(".startButton");
const startPage = document.querySelector(".startPage");
const questionsContainer = document.querySelector(".questionsContainer");

startBtn.addEventListener("click", () => {
  startPage.classList.add("hidden");
  questionsContainer.classList.remove("hidden");
  getQuiz();
});

// funktion för att gå vidare till nästa fråga eller visa slutskärm och starta om

function nextQuestion() {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    div.innerHTML = "";
    const messageContainer = document.querySelector(".messageContainer");
    const replayBtn = document.querySelector(".replayButton");

    questionsContainer.classList.add("hidden");
    messageContainer.classList.remove("hidden");

    // replay-knapp för att gå tillbaka till startsidan
    replayBtn.addEventListener("click", () => {
      startPage.classList.remove("hidden");
      messageContainer.classList.add("hidden");
    });
  }
}
