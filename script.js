// Elements
const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const questionCard = document.getElementById('question-card');
const successCard = document.getElementById('success-card');
const successHearts = document.getElementById('success-hearts');
const decorationsContainer = document.getElementById('decorations');

// Modal Elements
const confirmModal = document.getElementById('confirm-modal');
const modalQuestion = document.getElementById('modal-question');
const modalNoBtn = document.getElementById('modal-no-btn');
const modalYesBtn = document.getElementById('modal-yes-btn');
const modalNeymarImg = document.getElementById('modal-neymar-img');

// Prevent keyboard focus on the 'No' button in main screen (encourages 'Sim')
noBtn.setAttribute('tabindex', '-1');

// Infinite questions array for the modal loop
const questions = [
    "Tem certeza disso, B? O robô gigante do amor vai ficar triste e enferrujar... 🤖💔",
    "Pensa com carinho, Barbie... Eu já comprei 15 quilos de farelo de pão para a gente alimentar os pombos mutantes! 🐦🍿",
    "Nem um cafezinho quente servido num sapato crocs, Rapunsel? ☕👟",
    "E se eu prometer que vou tentar falar igual a um pato manco a noite inteira, Duda? 🦆",
    "Por favorzinho, Eduarda... Se você disser não, uma capivara calva vai chorar no pantanal! 🦫😭",
    "A Senhora Fabris não iria querer perder a oportunidade de ver minha coleção de tampinhas de garrafa raras... 🤵‍♂️👰‍♀️",
    "Olha que eu vou começar a latir no meio da rua, B... Au au? 🐶",
    "Ainda insistindo no 'Não', Barbie? Sabia que isso aumenta o risco de ser abduzida por alienígenas vegetarianos? 👽🥦",
    "E se eu te pagar um chocolate mastigado por uma fada alérgica a glúten, Rapunsel? 🍫🧚‍♀️",
    "Estou ficando sem neurônios funcionais, Duda! Meu cérebro virou purê de batata doce... 🥔",
    "Eu não vou parar de perguntar até os dinossauros voltarem e jogarem baralho, Eduarda! 🦖🃏",
    "A Senhora Fabris fica muito mais propensa a ganhar na loteria dizendo SIM! 🎰✨",
    "Prometo que vou te ensinar a ler a mente de uma alface romana, juro, B! 🥬🧠",
    "Você é mais difícil que abrir um sachê de ketchup com a boca, Barbie! Mas eu não desisto...",
    "Por favor? Aceita logo, Duda! Senão vou ter que vender minha alma para um duende agiota... 👺💸",
    "Ok, voltamos ao início da simulação cósmica, Rapunsel... Aceita ou vou ter que resetar o Wi-Fi do universo? 🌌📶"
];

// Mapping of each question to a specific Neymar reaction image
const neymarImagesByQuestion = [
    "neymar_sad.png",       // Q1: O robô gigante do amor triste
    "neymar_thinking.png",  // Q2: Pombos mutantes
    "neymar_funny.png",     // Q3: Crocs
    "neymar_funny.png",     // Q4: Pato manco
    "neymar_sad.png",       // Q5: Capivara calva
    "neymar_proud.png",     // Q6: Coleção de tampinhas
    "neymar_shocked.png",   // Q7: Latir no meio da rua
    "neymar_shocked.png",   // Q8: Abduzida por aliens
    "neymar_funny.png",     // Q9: Chocolate mastigado por fada
    "neymar_thinking.png",  // Q10: Purê de batata doce
    "neymar_thinking.png",  // Q11: Dinossauros jogando baralho
    "neymar_proud.png",     // Q12: Ganhar na loteria
    "neymar_thinking.png",  // Q13: Ler mente de alface
    "neymar_sad.png",       // Q14: Sachê de ketchup
    "neymar_begging.png",   // Q15: Duende agiota
    "neymar_shocked.png"    // Q16: Resetar Wi-Fi
];

// Funny and weird labels for the "Still Saying No" button in the modal
const noLabels = [
    "Sim, sou um monstro sem coração 👹",
    "Prefiro adotar um tijolo 🧱",
    "Não (quero virar poeira estelar) 🌌",
    "Ainda não, meu signo impede ♊",
    "Continuar dizendo não (teimosia nível Deus)",
    "Não mesmo, sou um robô frio 🤖",
    "Chamar o advogado da Duda 💼",
    "Invocar o botão de fuga 🌀",
    "Quero ver o limite do código 💻",
    "Ainda resistindo como uma batata 🥔",
    "Nãããão! (com voz de monstro)",
    "Ignorar e insistir 🚫",
    "Não, vou morar em uma caverna 🕳️",
    "Não (mas com respeito)",
    "Sou teimosa demais"
];

let currentQuestionIndex = 0;

/**
 * Updates the modal layout with the current question and button text
 */
function updateModalContent() {
    modalQuestion.textContent = questions[currentQuestionIndex];
    
    // Cycle through funny "No" labels
    const label = noLabels[currentQuestionIndex % noLabels.length];
    modalNoBtn.textContent = label;
    
    // Update Neymar reaction image dynamically
    modalNeymarImg.src = neymarImagesByQuestion[currentQuestionIndex];
}

/**
 * Shows the custom confirmation modal
 */
function showModal() {
    currentQuestionIndex = 0;
    updateModalContent();
    confirmModal.classList.remove('hidden');
}

/**
 * Hides the custom confirmation modal
 */
function hideModal() {
    confirmModal.classList.add('hidden');
}

/**
 * Triggers success card phase (transition to congratulations and hearts burst)
 */
function showSuccess() {
    questionCard.classList.add('hidden');
    successCard.classList.remove('hidden');
    
    // Trigger celebration hearts burst
    for (let i = 0; i < 50; i++) {
        setTimeout(spawnSuccessHeart, i * 70);
    }
}

// Binds main screen button events
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showModal();
});

yesBtn.addEventListener('click', () => {
    showSuccess();
});

// Modal button actions
modalNoBtn.addEventListener('click', () => {
    // Advance to next question in the loop (infinite cycle)
    currentQuestionIndex = (currentQuestionIndex + 1) % questions.length;
    updateModalContent();
    
    // Play a click reaction scale effect on the modal card
    const modalCard = confirmModal.querySelector('.modal-card');
    modalCard.style.transform = 'scale(0.95)';
    setTimeout(() => {
        modalCard.style.transform = 'scale(1)';
    }, 100);
});

modalYesBtn.addEventListener('click', () => {
    hideModal();
    showSuccess();
});

/**
 * Creates a background floating decoration (heart or star)
 */
function createDecoration() {
    if (document.hidden) return; // Save resource if page is backgrounded
    
    const isHeart = Math.random() > 0.4;
    const element = document.createElement('div');
    
    if (isHeart) {
        element.classList.add('float-heart');
        element.innerHTML = `
            <svg viewBox="0 0 32 32" width="100%" height="100%">
                <path d="M16 28.5C16 28.5 2 20.5 2 11.5C2 6.5 6 2.5 11 2.5C14 2.5 16 5 16 5C16 5 18 2.5 21 2.5C26 2.5 30 6.5 30 11.5C30 20.5 16 28.5 16 28.5Z" fill="#ff758c"/>
            </svg>
        `;
    } else {
        element.classList.add('float-star');
        element.innerHTML = `
            <svg viewBox="0 0 24 24" width="100%" height="100%">
                <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z" fill="#fcd34d"/>
            </svg>
        `;
    }

    const size = Math.random() * 20 + 12; // 12px to 32px
    const startX = Math.random() * (window.innerWidth - size);
    const duration = Math.random() * 7 + 5; // 5s to 12s
    const opacity = Math.random() * 0.4 + 0.2; // 0.2 to 0.6 opacity
    const spin = Math.random() * 360 - 180; // random spin degree

    element.style.setProperty('--duration', `${duration}s`);
    element.style.setProperty('--opacity', opacity);
    element.style.setProperty('--scale', size / 24);
    element.style.setProperty('--spin', `${spin}deg`);
    
    element.style.left = `${startX}px`;
    element.style.width = `${size}px`;
    element.style.height = `${size}px`;
    
    decorationsContainer.appendChild(element);
    
    setTimeout(() => {
        element.remove();
    }, duration * 1000);
}

// Start background sparkles & hearts
setInterval(createDecoration, 500);
// Generate initial batch so the page starts populated
for (let i = 0; i < 10; i++) {
    setTimeout(createDecoration, i * 150);
}

function spawnSuccessHeart() {
    const heart = document.createElement('div');
    heart.classList.add('float-heart');
    
    const colors = ['#ec4899', '#f43f5e', '#d946ef', '#fcd34d'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    heart.innerHTML = `
        <svg viewBox="0 0 32 32" width="100%" height="100%">
            <path d="M16 28.5C16 28.5 2 20.5 2 11.5C2 6.5 6 2.5 11 2.5C14 2.5 16 5 16 5C16 5 18 2.5 21 2.5C26 2.5 30 6.5 30 11.5C30 20.5 16 28.5 16 28.5Z" fill="${color}"/>
        </svg>
    `;

    const startX = Math.random() * successCard.offsetWidth;
    const duration = Math.random() * 3 + 2; // 2s to 5s
    const size = Math.random() * 22 + 14;
    const opacity = Math.random() * 0.7 + 0.3;
    const spin = Math.random() * 360 - 180;

    heart.style.setProperty('--duration', `${duration}s`);
    heart.style.setProperty('--opacity', opacity);
    heart.style.setProperty('--scale', size / 24);
    heart.style.setProperty('--spin', `${spin}deg`);
    
    heart.style.left = `${startX}px`;
    heart.style.bottom = `-20px`;
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;

    successHearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}
