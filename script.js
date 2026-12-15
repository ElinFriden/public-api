const select = document.querySelector("#dropMenu");

const div = document.querySelector(".questions");

let questions = [];

let currentIndex = 0;

let points = 0;

// början av funktionen som hämtar api-url och skapar och sätter ut elementen för frågor och svar
async function getQuiz() {
  div.innerHTML = "";
  const category = select.value;
  const quizUrl = `https://opentdb.com/api.php?amount=10&category=${category}&type=multiple&encode=url3986`;

  try {
    const response = await fetch(quizUrl);

    if (!response.ok) {
      throw new Error("The server said error");
    }

    const quiz = await response.json();

    questions = quiz.results;
    currentIndex = 0;
    points = 0;
    showQuestion();
  } catch (error) {
    console.error(error);
    div.innerHTML = "Something went wrong, please try again";
  }
}

//funktion för att visa en fråga åt gången

function showQuestion() {
  div.innerHTML = "";
  continueBtn.classList.add("hidden");
  continueBtn.disabled = true;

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
    answerBtn.classList.add("button", "optionButton");

    // räkna poäng om svaret är rätt, disable kanpparna för att inte kunna råka klicka sig vidare
    // och lägga till klasser för att visa rätt och fel svar

    answerBtn.addEventListener("click", () => {
      const allButtons = document.querySelectorAll(".optionButton");
      continueBtn.classList.remove("hidden");
      continueBtn.disabled = false;
      if (answerBtn.textContent === decodeURIComponent(item.correct_answer)) {
        pointCounter();
      }

      allButtons.forEach((btn) => {
        btn.disabled = true;
        if (btn.textContent === decodeURIComponent(item.correct_answer)) {
          btn.classList.add("correct");
        } else {
          btn.classList.add("wrong");
        }
      });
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

// räkna poäng

function pointCounter() {
  points++;
}

// knapp för att gå vidare till nästa fråga/ visa slutskärmen

const continueBtn = document.querySelector(".continueBtn");

continueBtn.addEventListener("click", () => {
  nextQuestion();
});

// funktion för att gå vidare till nästa fråga eller visa slutskärm och starta om

function nextQuestion() {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
    console.log(points);
  } else {
    div.innerHTML = "";
    continueBtn.classList.add("hidden");
    const messageContainer = document.querySelector(".messageContainer");
    const replayBtn = document.querySelector(".replayButton");
    const finalScore = document.querySelector(".score");

    finalScore.textContent = `Your score: ${points}/10`;

    questionsContainer.classList.add("hidden");
    messageContainer.classList.remove("hidden");

    // replay-knapp för att gå tillbaka till startsidan
    replayBtn.addEventListener("click", () => {
      startPage.classList.remove("hidden");
      messageContainer.classList.add("hidden");
    });
  }
}
