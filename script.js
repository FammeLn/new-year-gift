const questions = [
    // --- Новогодние вопросы (Викторина) ---
    {
        question: "В какой стране традиция наряжать ёлку появилась одной из первых?",
        answers: [
            { text: "Германия", correct: true },
            { text: "Россия", correct: false },
            { text: "Франция", correct: false },
            { text: "США", correct: false }
        ]
    },
    {
        question: "Почему Новый год празднуют именно 1 января?",
        answers: [
            { text: "Так решил Юлий Цезарь", correct: true },
            { text: "Это день зимнего солнцестояния", correct: false },
            { text: "Так написано в Библии", correct: false },
            { text: "Случайное совпадение", correct: false }
        ]
    },
    {
        question: "Какой персонаж приносит подарки в Японии на Новый год?",
        answers: [
            { text: "Санта-Клаус", correct: false },
            { text: "Сегацу-сан", correct: true },
            { text: "Дед Мороз", correct: false },
            { text: "Пер-Ноэль", correct: false }
        ]
    },
    {
        question: "Сколько раз бьют куранты в новогоднюю ночь?",
        answers: [
            { text: "10", correct: false },
            { text: "12", correct: true },
            { text: "1", correct: false },
            { text: "24", correct: false }
        ]
    },
    {
        question: "Какой символ у 2025 года по восточному календарю?",
        answers: [
            { text: "Дракон", correct: false },
            { text: "Змея", correct: true },
            { text: "Кролик", correct: false },
            { text: "Тигр", correct: false }
        ]
    },
    {
        question: "В какой стране Новый год встречают летом?",
        answers: [
            { text: "Австралия", correct: true },
            { text: "Канада", correct: false },
            { text: "Норвегия", correct: false },
            { text: "Япония", correct: false }
        ]
    },
    {
        question: "Что традиционно загадывают люди в новогоднюю ночь?",
        answers: [
            { text: "Желание", correct: true },
            { text: "Загадку", correct: false },
            { text: "Число", correct: false },
            { text: "Имя", correct: false }
        ]
    },
    {
        question: "Почему мандарины стали символом Нового года в СССР?",
        answers: [
            { text: "Они поспевали к зиме в Абхазии", correct: true },
            { text: "Их любил Сталин", correct: false },
            { text: "Они похожи на елочные шары", correct: false },
            { text: "Это был самый дешевый фрукт", correct: false }
        ]
    },

    // --- Семейные вопросы (Дискуссия) ---
    {
        question: "Какой самый запоминающийся Новый год в нашей семье?",
        type: "discussion"
    },
    {
        question: "Какая новогодняя традиция есть только у нас?",
        type: "discussion"
    },
    {
        question: "Какой подарок в детстве запомнился больше всего?",
        type: "discussion"
    },
    {
        question: "Кто в семье дольше всех не спит?",
        type: "discussion"
    },
    {
        question: "Какое блюдо обязательно должно быть на нашем столе?",
        type: "discussion"
    }
];

const cardsData = [
    {
        title: "Мама ❤️",
        text: "Мамочка, хочу пожелать тебе лучший год, как ты это и пророчишь! Пусть вся суета закончится и наконец настанет размеренная, спокойная жизнь. Не хочу видеть, как ты устаёшь по вечерам. Желаю долгих лет, больше денег, меньше работы и, конечно же, огромного женского счастья!",
        img: "IMG_7330.JPG"
    },
    {
        title: "Папа 💪",
        text: "Папа, желаю тебе качественного выздоровления! Пусть это и не будет мгновенно, но я хочу, чтобы ты чувствовал себя лучше с каждым днем. Больше сил, больше счастья и долгих-долгих лет жизни. Мы тебя любим!",
        img: "IMG_7394.JPG"
    },
    {
        title: "Сестренка Жулдыз 🌟",
        text: "Жулдыз, желаю тебе отлично сдать ЕНТ и поступить в ВУЗ твоей мечты! Ты большая молодец, что идешь на красный аттестат. Пусть твоя старательность принесет тебе огромный успех. Верь в себя!",
        img: "IMG_8654.JPG"
    },
    {
        title: "Елдана и Азамат 💍",
        text: "Елдана, желаю тебе легких и успешных родов! Мы все ждем появления мальчика. Ты недавно вышла замуж, поэтому желаю вам с Азаматом счастливой, крепкой и полной любви семейной жизни!",
        img: "IMG_8655.JPG"
    },
    {
        title: "Сестра Бота и племянники 👨‍👩‍👧‍👦",
        text: "Желаю счастливой семейной жизни! У тебя уже трое замечательных детей, пусть каждый из них растет в достатке и радости. Поздравляю старшую с прошедшим днем рождения, пусть первый класс в следующем году станет началом увлекательного пути!",
        img: "IMG_7330.JPG"
    }
];

const mainMenu = document.getElementById('main-menu');
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const cardsScreen = document.getElementById('cards-screen');

const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const progressBar = document.getElementById('progress');
const scoreElement = document.getElementById('score');
const totalQuestionsElement = document.getElementById('total-questions');
const resultMessage = document.getElementById('result-message');
const soundToggleBtn = document.getElementById('sound-toggle');
const bgMusic = document.getElementById('bg-music');
const nextBtn = document.getElementById('next-btn');

let currentQuestionIndex = 0;
let score = 0;
let isSoundOn = false;

// --- Navigation Logic ---
document.getElementById('btn-quiz').addEventListener('click', () => {
    mainMenu.classList.remove('active');
    mainMenu.classList.add('hidden');
    startScreen.classList.remove('hidden');
    startScreen.classList.add('active');
});

document.getElementById('btn-cards').addEventListener('click', () => {
    mainMenu.classList.remove('active');
    mainMenu.classList.add('hidden');
    cardsScreen.classList.remove('hidden');
    cardsScreen.classList.add('active');
    renderCards();
});

document.querySelectorAll('.btn-back').forEach(btn => {
    btn.addEventListener('click', () => {
        // Hide all screens
        [startScreen, quizScreen, resultScreen, cardsScreen].forEach(s => {
            s.classList.add('hidden');
            s.classList.remove('active');
        });
        // Show menu
        mainMenu.classList.remove('hidden');
        mainMenu.classList.add('active');
    });
});

// --- Cards Logic ---
function renderCards() {
    const grid = document.querySelector('.cards-grid');
    grid.innerHTML = ''; // Clear existing
    cardsData.forEach(card => {
        const cardEl = document.createElement('div');
        cardEl.classList.add('card');
        cardEl.innerHTML = `
            <img src="${card.img}" alt="${card.title}" class="card-img" onerror="this.src='https://via.placeholder.com/400x200?text=Family+Photo'">
            <div class="card-content">
                <h3>${card.title}</h3>
                <p>${card.text}</p>
            </div>
        `;
        grid.appendChild(cardEl);
    });
}

// --- Quiz Logic ---
// Audio Context for Sound Effects (Synthesizer)
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playTone(freq, type, duration) {
    if (!isSoundOn) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    gain.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + duration);
    osc.stop(audioCtx.currentTime + duration);
}

function playCorrectSound() {
    // Ding! (High sine wave)
    playTone(600, 'sine', 0.1);
    setTimeout(() => playTone(1200, 'sine', 0.4), 100);
}

function playWrongSound() {
    // Buzz (Low sawtooth)
    playTone(150, 'sawtooth', 0.3);
}

function playWinSound() {
    // Simple Arpeggio
    if (!isSoundOn) return;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C Major
    notes.forEach((note, i) => {
        setTimeout(() => playTone(note, 'sine', 0.3), i * 200);
    });
}

soundToggleBtn.addEventListener('click', () => {
    isSoundOn = !isSoundOn;
    soundToggleBtn.innerText = isSoundOn ? '🔊' : '🔇';
    if (isSoundOn) {
        bgMusic.volume = 0.3;
        bgMusic.play().catch(e => console.log("Autoplay prevented"));
        // Resume AudioContext if suspended
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
    } else {
        bgMusic.pause();
    }
});

document.getElementById('start-btn').addEventListener('click', () => {
    playTone(400, 'sine', 0.1); // Click sound
    startQuiz();
});
document.getElementById('restart-btn').addEventListener('click', () => {
    playTone(400, 'sine', 0.1);
    restartQuiz();
});

nextBtn.addEventListener('click', () => {
    playTone(400, 'sine', 0.1);
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
});

function startQuiz() {
    startScreen.classList.add('hidden');
    startScreen.classList.remove('active');
    quizScreen.classList.remove('hidden');
    quizScreen.classList.add('active');
    currentQuestionIndex = 0;
    score = 0;
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    questionText.innerText = currentQuestion.question;
    
    // Update progress bar
    const progressPercent = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = `${progressPercent}%`;

    if (currentQuestion.type === 'discussion') {
        // Discussion Mode
        quizScreen.classList.add('discussion-mode');
        nextBtn.classList.remove('hidden');
        
        const discussionText = document.createElement('div');
        discussionText.classList.add('discussion-text');
        discussionText.innerText = "Обсудите это вместе! (Баллы не начисляются)";
        answersContainer.appendChild(discussionText);
        
    } else {
        // Quiz Mode
        quizScreen.classList.remove('discussion-mode');
        nextBtn.classList.add('hidden');
        
        currentQuestion.answers.forEach(answer => {
            const button = document.createElement('button');
            button.innerText = answer.text;
            button.classList.add('answer-btn');
            if (answer.correct) {
                button.dataset.correct = answer.correct;
            }
            button.addEventListener('click', selectAnswer);
            answersContainer.appendChild(button);
        });
    }
}

function resetState() {
    while (answersContainer.firstChild) {
        answersContainer.removeChild(answersContainer.firstChild);
    }
    nextBtn.classList.add('hidden');
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    
    if (isCorrect) {
        selectedBtn.classList.add('correct');
        playCorrectSound();
        score++;
    } else {
        selectedBtn.classList.add('wrong');
        playWrongSound();
        // Show correct answer
        Array.from(answersContainer.children).forEach(button => {
            if (button.dataset.correct === "true") {
                button.classList.add('correct');
            }
        });
    }

    // Disable all buttons
    Array.from(answersContainer.children).forEach(button => {
        button.disabled = true;
        button.style.cursor = 'default';
    });

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            showScore();
        }
    }, 1500);
}

function showScore() {
    quizScreen.classList.add('hidden');
    quizScreen.classList.remove('active');
    resultScreen.classList.remove('hidden');
    resultScreen.classList.add('active');
    
    // Count only trivia questions for total
    const triviaQuestionsCount = questions.filter(q => !q.type).length;
    
    scoreElement.innerText = score;
    totalQuestionsElement.innerText = triviaQuestionsCount;

    if (score === triviaQuestionsCount) {
        resultMessage.innerText = "🏆 Ты знаешь всё! Супер-приз твой!";
        playWinSound();
    } else if (score > triviaQuestionsCount / 2) {
        resultMessage.innerText = "👍 Неплохо! Но есть к чему стремиться.";
        playWinSound();
    } else {
        resultMessage.innerText = "😅 Главное - участие и веселье!";
        playWrongSound();
    }
}

function restartQuiz() {
    resultScreen.classList.add('hidden');
    resultScreen.classList.remove('active');
    startScreen.classList.remove('hidden');
    startScreen.classList.add('active');
}

// Snow Effect
function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    snowflake.innerText = '❄';
    snowflake.style.left = Math.random() * 100 + 'vw';
    snowflake.style.animationDuration = Math.random() * 3 + 2 + 's';
    snowflake.style.opacity = Math.random();
    snowflake.style.fontSize = Math.random() * 10 + 10 + 'px';
    
    document.body.appendChild(snowflake);
    
    setTimeout(() => {
        snowflake.remove();
    }, 5000);
}

setInterval(createSnowflake, 100);
