const quizUrl = "https://opentdb.com/api.php?amount=10&difficulty=easy";

console.log("hej");

const div = document.querySelector("div");

// början av funktionen som hämtar api-url och skapar och sätter ut elementen för frågor och svar

async function getQuiz() {
  const response = await fetch(quizUrl);

  const quiz = await response.json();
  console.log(quiz);

  // arryen från url heter results, funktion för att skriva ut frågorna och svaren
  quiz.results.forEach((item) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = item.question;
    div.appendChild(paragraph);

    // hämta ut rätt och fel svar eftersom de ligger på olika ställen i arrayen. spread-operator (...) för att
    // dela upp arrayen med fel svar så alla svar blir egna element och får egna knappar
    const allAnswers = [...item.incorrect_answers, item.correct_answer];

    // function för att få svarsalternativen i olika ordning

    allAnswers.sort(function () {
      return 0.5 - Math.random();
    });

    // funktion som skapar knappar för alla svarsalternativ

    allAnswers.forEach((option) => {
      const answerBtn = document.createElement("button");
      answerBtn.textContent = option;

      if (option === item.correct_answer) {
        answerBtn.classList.add("correct");
      }
      div.appendChild(answerBtn);
    });
  });
}

getQuiz();
