const studentForm = document.getElementById("studentForm");
const quizQuestions = document.getElementById("quizQuestions");
const submitQuiz = document.getElementById("submitQuiz");
const instruction = document.getElementById("instruction");
const result = document.getElementById("result");
const timerDisplay = document.getElementById("timer");

let timeLeft = 300; 
let timerInterval;

function startTimer() {
  timerInterval = setInterval(function () {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    seconds = seconds < 10 ? "0" + seconds : seconds;

    timerDisplay.textContent = "Time Left: " + minutes + ":" + seconds;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      timerDisplay.textContent = "Time's up!";
      submitQuiz.click();
    }

    timeLeft--;
  }, 1000);
}

studentForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const roll = document.getElementById("roll").value;
  const branch = document.getElementById("branch").value;
  const section = document.getElementById("section").value;

  if (name === "" || roll === "" || branch === "" || section === "") {
    alert("Please enter all student details.");
    return;
  }
  studentForm.style.display = "none";
  instruction.textContent = "Welcome, " + name;
  quizQuestions.style.display = "block";
  startTimer();
});

submitQuiz.addEventListener("click", function () {
  clearInterval(timerInterval); 
  const answer1 = document.querySelector('input[name="question1"]:checked');
  const answer2 = document.querySelector('input[name="question2"]:checked');
  const answer3 = document.querySelector('input[name="question3"]:checked');
  if (answer1 === null || answer2 === null || answer3 === null) {
    result.textContent = "Please answer all questions.";
    result.style.color = "red";
    return;
  }
  let score = 0;
  if (answer1.value == "Delhi") {
    score++;
  }
  if (answer2.value == "HTML") {
    score++;
  }
  if (answer3.value == 10) {
    score++;
  }

  result.textContent = "Your score is " + score + " out of 3.";
  result.style.color = "green";
});