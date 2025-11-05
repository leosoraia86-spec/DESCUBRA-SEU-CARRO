// Menu Mobile
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Fechar menu ao clicar em link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth Scroll
const links = document.querySelectorAll('a[href^="#"]');

links.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Simulado de Questões
const quizData = [
    {
        question: "Qual é a velocidade máxima permitida em vias arteriais urbanas quando não houver sinalização específica?",
        options: ["40 km/h", "50 km/h", "60 km/h", "70 km/h"],
        correct: 2,
        explanation: "Em vias arteriais urbanas sem sinalização específica, o limite é de 60 km/h conforme o Código de Trânsito Brasileiro."
    },
    {
        question: "O que significa a placa de advertência em formato de triângulo com bordas vermelhas e fundo amarelo?",
        options: ["Indicação de direção", "Advertência de perigo", "Proibição de passagem", "Obrigação de parar"],
        correct: 1,
        explanation: "As placas em formato de triângulo com bordas vermelhas e fundo amarelo são placas de advertência que indicam perigos à frente."
    },
    {
        question: "Em uma via de mão dupla, quando devo usar a luz alta do veículo?",
        options: ["Sempre durante a noite", "Apenas quando não houver veículos no sentido contrário", "Durante o dia com neblina", "Em vias mal iluminadas"],
        correct: 1,
        explanation: "A luz alta deve ser usada apenas quando não houver veículos no sentido contrário para não causar ofuscamento."
    },
    {
        question: "Qual é a distância mínima que se deve manter de um veículo da frente em trânsito rápido?",
        options: ["10 metros", "20 metros", "Distância de 2 segundos", "50 metros"],
        correct: 2,
        explanation: "A distância de segurança deve ser calculada pelo tempo de 2 segundos entre os veículos, independentemente da velocidade."
    },
    {
        question: "O que fazer ao se aproximar de uma passagem de nível (ferrovia) com a barreira fechada?",
        options: ["Aproximar-se devagar", "Parar a 5 metros da barreira", "Aguardar atrás da linha de segurança", "Ultrapassar pela contramão"],
        correct: 2,
        explanation: "Deve-se parar atrás da linha de segurança e aguardar a abertura da barreira, nunca tentar ultrapassar."
    },
    {
        question: "Qual é a penalidade para dirigir utilizando celular?",
        options: ["Multa leve", "Multa média", "Multa grave (R$ 195,23)", "Multa gravíssima (R$ 390,16)"],
        correct: 2,
        explanation: "Dirigir utilizando celular é infração grave, com multa de R$ 195,23 e 5 pontos na carteira."
    },
    {
        question: "Em uma interseção sem sinalização, quem tem prioridade de passagem?",
        options: ["Quem vem pela direita", "Quem vem pela esquerda", "Quem está na via principal", "Quem chegar primeiro"],
        correct: 0,
        explanation: "Na ausência de sinalização, quem vem pela direita tem prioridade de passagem."
    },
    {
        question: "O que significa a sinalização horizontal em faixa amarela contínua?",
        options: ["Permite ultrapassagem", "Proíbe ultrapassagem", "Indica via de trânsito lento", "Marcação de ciclovia"],
        correct: 1,
        explanation: "A faixa amarela contínua indica proibição de ultrapassagem para o lado onde está a faixa."
    },
    {
        question: "Quando devo ligar os faróis baixos obrigatoriamente?",
        options: ["Apenas à noite", "Em túneis e durante a noite", "Sempre que chover", "Em vias rurais"],
        correct: 1,
        explanation: "Os faróis baixos devem ser ligados obrigatoriamente em túneis e durante a noite."
    },
    {
        question: "Qual é a documentação obrigatória para dirigir?",
        options: ["Apenas CNH", "CNH e CRLV", "CNH, CRLV e documento pessoal", "Apenas CRLV"],
        correct: 2,
        explanation: "O motorista deve portar CNH válida, CRLV do veículo e documento pessoal com foto."
    }
];

// Variáveis do Quiz
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

// Elementos DOM
const startQuizBtn = document.getElementById('startQuiz');
const quizContainer = document.getElementById('quizContainer');
const quizResult = document.getElementById('quizResult');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const questionNumberEl = document.getElementById('questionNumber');
const scoreEl = document.getElementById('score');
const nextBtn = document.getElementById('nextBtn');
const finishBtn = document.getElementById('finishBtn');
const restartBtn = document.getElementById('restartQuiz');
const finalScoreEl = document.getElementById('finalScore');
const resultMessageEl = document.getElementById('resultMessage');

// Iniciar Quiz
startQuizBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
finishBtn.addEventListener('click', finishQuiz);
restartBtn.addEventListener('click', restartQuiz);

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
    
    startQuizBtn.parentElement.style.display = 'none';
    quizContainer.style.display = 'block';
    quizResult.style.display = 'none';
    
    loadQuestion();
    updateScore();
}

function loadQuestion() {
    const question = quizData[currentQuestion];
    questionEl.textContent = question.question;
    questionNumberEl.textContent = `Questão ${currentQuestion + 1} de ${quizData.length}`;
    
    optionsEl.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = option;
        optionDiv.addEventListener('click', () => selectAnswer(index));
        optionsEl.appendChild(optionDiv);
    });
    
    selectedAnswer = null;
    nextBtn.disabled = true;
    nextBtn.style.display = currentQuestion === quizData.length - 1 ? 'none' : 'block';
    finishBtn.style.display = currentQuestion === quizData.length - 1 ? 'block' : 'none';
}

function selectAnswer(index) {
    if (selectedAnswer !== null) return;
    
    selectedAnswer = index;
    const options = document.querySelectorAll('.option');
    options[index].classList.add('selected');
    
    // Verificar resposta após pequeno delay para melhor UX
    setTimeout(() => {
        checkAnswer();
    }, 500);
}

function checkAnswer() {
    const question = quizData[currentQuestion];
    const options = document.querySelectorAll('.option');
    
    options[selectedAnswer].classList.remove('selected');
    
    if (selectedAnswer === question.correct) {
        options[selectedAnswer].classList.add('correct');
        score++;
        updateScore();
    } else {
        options[selectedAnswer].classList.add('incorrect');
        options[question.correct].classList.add('correct');
    }
    
    // Desabilitar todas as opções
    options.forEach(option => {
        option.style.pointerEvents = 'none';
    });
    
    // Habilitar botão próximo
    nextBtn.disabled = false;
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    }
}

function finishQuiz() {
    checkAnswer();
    
    setTimeout(() => {
        quizContainer.style.display = 'none';
        quizResult.style.display = 'block';
        
        const percentage = Math.round((score / quizData.length) * 100);
        finalScoreEl.textContent = `Você acertou ${score} de ${quizData.length} questões (${percentage}%)`;
        
        let message = '';
        if (percentage >= 80) {
            message = 'Parabéns! Você está muito bem preparado para a prova teórica! 🎉';
        } else if (percentage >= 60) {
            message = 'Bom desempenho! Continue estudando para garantir a aprovação. 📚';
        } else {
            message = 'Continue estudando! Reveja o conteúdo teórico e tente novamente. 💪';
        }
        
        resultMessageEl.textContent = message;
    }, 1000);
}

function restartQuiz() {
    quizResult.style.display = 'none';
    startQuizBtn.parentElement.style.display = 'block';
}

function updateScore() {
    scoreEl.textContent = `Pontuação: ${score}`;
}

// Animações ao Scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animação
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.feature-card, .theory-card, .tip-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Contador de visitas simples (localStorage)
function updateVisitCounter() {
    let visits = localStorage.getItem('siteVisits') || 0;
    visits = parseInt(visits) + 1;
    localStorage.setItem('siteVisits', visits);
    
    // Opcional: mostrar contador em algum lugar do site
    console.log(`Número de visitas: ${visits}`);
}

// Inicializar contador quando a página carregar
window.addEventListener('load', updateVisitCounter);

// Validação de formulário de contato (se houver)
function validateContactForm(form) {
    const nome = form.querySelector('#nome').value.trim();
    const email = form.querySelector('#email').value.trim();
    const mensagem = form.querySelector('#mensagem').value.trim();
    
    if (!nome || !email || !mensagem) {
        alert('Por favor, preencha todos os campos.');
        return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Por favor, insira um email válido.');
        return false;
    }
    
    return true;
}