const grid = document.getElementById('grid');
const winsElement = document.getElementById('Wins');
const lossesElement = document.getElementById('Losses');
const attemptElement = document.getElementById('attempt');
const matchedElement = document.getElementById('matched');

let wins = Number(localStorage.getItem('wins')) || 0;
if (winsElement) {
    winsElement.textContent = `👑Wins: ${wins}`;
}

let losses = Number(localStorage.getItem('losses')) || 0;
if (lossesElement) {
    lossesElement.textContent = `🤡Losses: ${losses}`;
}

let attempts = Number(localStorage.getItem('attempts')) || 0;
if (attemptElement) {
    attemptElement.textContent = `Attempts: ${attempts}`;
}

let matched = Number(localStorage.getItem('matched')) || 0;
if (matchedElement) {
    matchedElement.textContent = `Matches: ${matched}`;
}
const allImages = [
    'assets/img/img1.jpg',
    'assets/img/img2.jpg',
    'assets/img/img3.jpg',
    'assets/img/img4.jpg',
    'assets/img/img5.jpg',
    'assets/img/img6.jpg',
    'assets/img/img7.jpg',
    'assets/img/img8.jpg'
];

if (grid) {
const urlParams = new URLSearchParams(window.location.search);
const difficulty = urlParams.get('mode') || 'easy';

document.body.classList.add(`${difficulty}-bg`);

let selectedImages;
let columns;

if (difficulty === 'easy') {
    selectedImages = allImages.slice(0, 4); 
    columns = 4;
} else if (difficulty === 'medium') {
    selectedImages = allImages.slice(0, 6);
    columns = 4;
} else {
    selectedImages = allImages;
    columns = 4;
}

let cards = [...selectedImages, ...selectedImages];
let flippedCards = [];
let lockBoard = false;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function createBoard() {
    grid.innerHTML = '';
    grid.style.gridTemplateColumns = `repeat(${columns}, 1fr)`;
    shuffle(cards);

    cards.forEach((imgSrc) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.image = imgSrc;

        card.innerHTML = `
            <div class="card-face card-front"></div>
            <div class="card-face card-back">
                <img src="${imgSrc}" alt="Card">
            </div>
        `;

        card.addEventListener('click', flipCard);
        grid.appendChild(card);
    });
}

function flipCard() {
    if (lockBoard || this === flippedCards[0] || this.classList.contains('matched')) {
        return;
    }
    
    if (!timer) startTimer();

    this.classList.add('flipped');
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        checkForMatch();
    }
}

function checkForMatch() {
    attempts++;
    localStorage.setItem('attempts', attempts);
        if (attemptElement) {
        attemptElement.textContent = `Attempts: ${attempts}`;
        }
    const [card1, card2] = flippedCards;
    const isMatch = card1.dataset.image === card2.dataset.image;

    if (isMatch) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        flippedCards = [];

        matched++;
        localStorage.setItem('matched', matched);
        if (matchedElement) {
            matchedElement.textContent = `Matches: ${matched}`;
        }

        if (document.querySelectorAll('.matched').length === cards.length) {
            clearInterval(timer);

            wins++;
            localStorage.setItem('wins', wins);

            setTimeout(() => {
                document.getElementById('winnerawardtxt').style.display = 'block';
                const vid = document.getElementById('winneraward');
                vid.style.display = 'block';
                vid.play();
                vid.onended = () => { window.location.href = 'difficultymenu.html'; };
                }, 250);
        }
    } else {
        lockBoard = true;
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
            lockBoard = false;
        }, 600);
    }
}

let timer;
let timerleft;

    if (difficulty === 'easy') {
        timerleft = 60;
    } else if (difficulty === 'medium') {
        timerleft = 40;
    } else {
        timerleft = 20;
    };

    document.getElementById('timer').textContent = `Time: ${timerleft}s`;
function startTimer() {
    
    timer = setInterval(() => {
        timerleft--;

        const timerElement = document.getElementById('timer');
        timerElement.textContent = `Time: ${timerleft}s`;
        timerElement.style.display = 'block';

        if (timerleft <= 0) {
        clearInterval(timer);

        losses++;
        localStorage.setItem('losses', losses);

        setTimeout(() => {
            const vid = document.getElementById('loseraward');
            document.getElementById('loserawardtxt').style.display = 'block';
            vid.style.display = 'block';
            vid.play();
            vid.onended = () => { window.location.href = 'difficultymenu.html'; };
            }, 200);
    }
    }, 1000);
}

function resetGame() {
    localStorage.setItem('attempts', 0);
    localStorage.setItem('matched', 0);
    location.reload();
}

createBoard();

}
