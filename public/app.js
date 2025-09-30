const questionContainer = document.getElementById('question');
const answersContainer = document.getElementById('answers');
const timerElement = document.getElementById('timer');
const scoreElement = document.getElementById('score');
const finalScoreElement = document.getElementById('final-score');
const leaderboardContainer = document.getElementById('leaderboard');

let currentQuestionIndex = 0;
let score = 0;
let timer = 250;
let questions = [];

// Gets questions from the JSON file
    // Retrieves and randomizes the questions
      // Randomizes the location of the correct answer between A, B, C, D
fetch('/questions')
  .then(response => response.json())
  .then(data => {
    questions = data;
    startQuiz();
  })
  .catch(err => console.error(" COULDNT LOAD QUESTIONS ", err));

// Starts the quiz up
    // Once the quiz is started the timer is as well
function startQuiz() {
  showQuestion();
  startTimer();
}

// Shows the question and answers
function showQuestion() {
  const currentQuestion = questions[currentQuestionIndex];
  questionContainer.textContent = currentQuestion.question;
  // Clear previous answers
  answersContainer.innerHTML = ''; 

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement('button');
    button.textContent = answer.text;
    button.onclick = () => checkAnswer(answer.correct);
    answersContainer.appendChild(button);
  });
}

// Checks if selected answer is right. 
  // If the answer is right then it will add one point to the users score. 
function checkAnswer(isCorrect) {
  if (isCorrect) {
    score++;
    scoreElement.textContent = score;
  }
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } 
  
  else {
    endQuiz();
  }
}

// Starts the timer for 250 seconds. 
function startTimer() {
  const timerInterval = setInterval(() => {
    timer--;
    timerElement.textContent = timer;

    if (timer <= 0) {
      clearInterval(timerInterval);
      endQuiz();
    }
  }, 1000);
}

function endQuiz() {
  
    // Ask the player for their name
    const playerName = prompt("Enter a username:");
  
    // checks if the name is empty of NULL
    if (!playerName || playerName.trim() === "") {
      alert("Name is required to save the score.");
      // doesn't continue to endpage if a name isn't given
      return; 
    }
  
    // Store the score and name in localStorage
      // Add the player's name and score to the leaderboard
        // Sorts the laderboard from hgihest score to lowest score
          // saves the leaderboard back to the local file
            // Scores name and score seperately. 
              // Displays them on the endpage 
                // Redirects the user to the endpage
    fetch("/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ playerName, score }),
  })
    .then(() => {
      // Redirect to end page
      window.location.href = "/end";
    })
    .catch((err) => console.error("Error submitting score:", err));

}
