// Quiz data
const quiz = [
    {question: 'What is 2 + 2', options: ['3', '4', '5'], answer: '4'},
    {question: 'What is the capital city of France', options: ['Berlin', 'Paris', 'London'], answer: 'Paris'},
    {question: 'Which is JavaScript Framework?', options: ['React', 'Django', 'Laravel'], answer: 'React'}
];

//Element
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const timerEl  =  document.getElementById('timer');
const scoreEl = document.getElementById('score');
const startBtn = document.getElementById('startBtn');

let score = 0;
let currentQuestion = 0;
let timeLeft = 10;
let timerId;

// --- Higher Order Functions in Action ---
// 1. Callback function to check answers
function checkAnswer(selected, correct, callback) {
    if(selected === correct) {
        callback(true); // answer correct
        
    } else {
        callback(false) // wrong answer
    }
} 

// 2. Returning function for score multiplier

function multiplier(factor) {
    return function(points) {
        return points * factor;
    };
}

const doublePoints = multiplier(2)  // double points if correct

// Start quiz
startBtn.addEventListener('click', startQuiz);

function startQuiz() {
    score = 0;
    currentQuestion = 0;
    showQuestion();

};

// Show a question
function showQuestion() {
    if(currentQuestion >= quiz.length) {
        endQuiz();
        return;
    }

    // Display question
    let q = quiz[currentQuestion];
    questionEl.textContent = q.question;

    // Clear old options
    optionsEl.innerHTML = '';

    // Add new options
    q.options.forEach(option => {
        const btn = document.createElement('button');
        btn.textContent = option;
        btn.addEventListener('click', () => {
            checkAnswer(option, q.answer, function(isCorrect) {
                if(isCorrect) {
                    score += doublePoints(5);  // use returning function
                }
                scoreEl.textContent = `Score: ${score}`;
                currentQuestion++;
                clearInterval(timerId);
                showQuestion();
            });
        });
        optionsEl.append(btn)
    });

    // Start timer for this question
    startTimer();
};

// 3. setTimeout & setInterval for timer
function startTimer() {
    timeLeft = 10;
    timerEl.textContent = `⏱ Time Left: ${timeLeft} s`;
    timerId = setInterval(() => {
        timeLeft --;
        timerEl.textContent = `⏱ Time Left: ${timeLeft} s`;
        if(timeLeft <= 0) {
            clearInterval(timerId);
            currentQuestion++;
            showQuestion()
        }
    }, 1000)
}

function endQuiz() {
    questionEl.textContent = `🎉 Quiz Over!`;
    optionsEl.innerHTML = '';
    timerEl.textContent = '';
}