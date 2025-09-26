// --- Elementos do DOM ---
const startScreen = document.getElementById('start-screen');
const startButton = document.getElementById('start-btn');
const quizContainer = document.getElementById('quiz');
const questionCounter = document.getElementById('question-counter');
const questionElement = document.getElementById('question');
const answerButtonsElement = document.getElementById('answer-buttons');
const hintButton = document.getElementById('hint-btn');
const feedbackElement = document.getElementById('feedback');
const progressBar = document.getElementById('progress-bar');
const resultsContainer = document.getElementById('results');
const scoreText = document.getElementById('score-text');
const finalMessageText = document.getElementById('final-message');
const restartButton = document.getElementById('restart-btn');

// Variáveis do jogo 
let shuffledQuestions, currentQuestionIndex;
let score = 0;

// Perguntas do Quiz com dicas
const questions = [
  {
    question: 'Qual lixeira usamos para jogar garrafas de plástico?',
    answers: [
      { text: 'Azul (Papel)', correct: false }, { text: 'Amarela (Metal)', correct: false },
      { text: 'Vermelha (Plástico)', correct: true }, { text: 'Verde (Vidro)', correct: false }
    ],
    hint: 'É a cor associada ao fogo, que antigamente era necessário para moldar certos materiais.'
  },
  {
    question: 'O que devemos fazer para economizar água em casa?',
    answers: [
      { text: 'Tomar banhos bem longos', correct: false }, { text: 'Fechar a torneira ao escovar os dentes', correct: true },
      { text: 'Lavar a calçada com mangueira', correct: false }, { text: 'Deixar a torneira pingando', correct: false }
    ],
    hint: 'Pense em um momento em que a água fica correndo sem ninguém estar usando diretamente.'
  },
  {
    question: 'Qual atitude ajuda a diminuir o aquecimento do planeta?',
    answers: [
      { text: 'Andar mais de carro', correct: false }, { text: 'Deixar as luzes acesas', correct: false },
      { text: 'Usar sacolas plásticas', correct: false }, { text: 'Plantar uma árvore', correct: true }
    ],
    hint: 'As plantas são ótimas para purificar o ar que respiramos!'
  },
  {
    question: 'Qual destes objetos pode ser reciclado muitas vezes?',
    answers: [
      { text: 'Lata de alumínio', correct: true }, { text: 'Pilha de controle remoto', correct: false },
      { text: 'Isopor', correct: false }, { text: 'Guardanapo sujo', correct: false }
    ],
    hint: 'É um metal leve usado em latinhas de refrigerante.'
  },
  {
    question: 'O que significa a sigla ODS 13?',
    answers: [
      { text: 'Proteger os oceanos', correct: false }, { text: 'Ação contra a mudança global do clima', correct: true },
      { text: 'Acabar com a fome', correct: false }, { text: 'Educação de qualidade para todos', correct: false }
    ],
    hint: 'Está relacionado ao tempo, temperatura e eventos como tempestades e secas.'
  },
  {
    question: 'Qual fonte de energia é limpa e não polui o ar?',
    answers: [
      { text: 'Energia do Sol (solar)', correct: true }, { text: 'Queima de carvão', correct: false },
      { text: 'Gasolina do carro', correct: false }, { text: 'Queima de madeira', correct: false }
    ],
    hint: 'Pense na maior estrela do nosso sistema!'
  },
  {
    question: 'O que acontece se jogarmos lixo nos rios?',
    answers: [
      { text: 'Os peixes ficam felizes', correct: false }, { text: 'A água fica mais limpa', correct: false },
      { text: 'Polui a água e prejudica os animais', correct: true }, { text: 'Nada, o lixo desaparece', correct: false }
    ],
    hint: 'Imagine beber uma água onde alguém jogou lixo. Seria bom para você?'
  },
  {
    question: 'Reutilizar um pote de vidro para guardar algo é um exemplo de:',
    answers: [
      { text: 'Reduzir', correct: false }, { text: 'Reciclar', correct: false },
      { text: 'Reutilizar', correct: true }, { text: 'Desperdiçar', correct: false }
    ],
    hint: 'É quando você usa a mesma coisa de novo, talvez para uma função diferente.'
  },
  {
    question: 'Qual o jeito mais ecológico de ir para a escola, se você mora perto?',
    answers: [
      { text: 'De carro, sozinho com um adulto', correct: false }, { text: 'Andando ou de bicicleta', correct: true },
      { text: 'De helicóptero', correct: false }, { text: 'De ônibus espacial', correct: false }
    ],
    hint: 'Qual opção não solta fumaça e ainda faz bem para a saúde?'
  },
  {
    question: 'Por que apagar a luz ao sair de um cômodo é importante?',
    answers: [
      { text: 'Para deixar o quarto escuro', correct: false }, { text: 'Para economizar energia elétrica', correct: true },
      { text: 'Porque a luz pode queimar o chão', correct: false }, { text: 'Não é importante', correct: false }
    ],
    hint: 'Essa atitude ajuda a diminuir a conta de luz no final do mês.'
  }
];

// Event listeners -
startButton.addEventListener('click', startGame);
hintButton.addEventListener('click', showHint);
restartButton.addEventListener('click', () => {
  resultsContainer.classList.add('hide');
  startScreen.classList.remove('hide');
});

// -Funções do jogo
function startGame() {
  startScreen.classList.add('hide');
  score = 0;
  shuffledQuestions = questions.sort(() => Math.random() - 0.5);
  currentQuestionIndex = 0;

  // Limpa classes de animação antes de começar
  quizContainer.classList.remove('page-exit', 'page-enter');

  setNextQuestion();
}

function setNextQuestion() {
  resetState();
  if (currentQuestionIndex < shuffledQuestions.length) {
    showQuestion(shuffledQuestions[currentQuestionIndex]);
    updateProgressBar();
    quizContainer.classList.remove('hide');
    quizContainer.classList.add('page-enter'); // Animação de entrada
  } else {
    showResults();
  }
}

function showQuestion(question) {
  questionCounter.innerText = `Pergunta ${currentQuestionIndex + 1} de ${questions.length}`;
  questionElement.innerText = question.question;
  question.answers.forEach(answer => {
    const button = document.createElement('button');
    button.innerText = answer.text;
    button.classList.add('btn');
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener('click', selectAnswer);
    answerButtonsElement.appendChild(button);
  });
}

function resetState() {
  feedbackElement.innerText = '';
  feedbackElement.className = 'feedback';
  hintButton.disabled = false;
  quizContainer.classList.remove('page-enter'); // Remove a classe de animação para a próxima

  while (answerButtonsElement.firstChild) {
    answerButtonsElement.removeChild(answerButtonsElement.firstChild);
  }
}

function selectAnswer(e) {
  const selectedButton = e.target;
  const correct = selectedButton.dataset.correct === 'true';

  Array.from(answerButtonsElement.children).forEach(button => {
    button.disabled = true;
    setStatusClass(button, button.dataset.correct === 'true');
  });

  if (correct) {
    score++;
    feedbackElement.innerText = 'Correto! ✔️';
    feedbackElement.classList.add('correct');
  } else {
    feedbackElement.innerText = 'Errado! ✖️';
    feedbackElement.classList.add('wrong');
  }

  // Espera um tempo para o usuário ver o feedback antes de virar a página
  setTimeout(() => {
    currentQuestionIndex++;
    quizContainer.classList.remove('page-enter');
    quizContainer.classList.add('page-exit'); // Animação de saída

    // Espera a animação de saída terminar para carregar a próxima pergunta
    setTimeout(setNextQuestion, 500); // Deve ser a mesma duração da animação no CSS
  }, 2000); // 2 segundos
}

function showHint() {
  alert(shuffledQuestions[currentQuestionIndex].hint);
  hintButton.disabled = true;
}

function setStatusClass(element, correct) {
  if (correct) {
    element.classList.add('correct');
  } else {
    element.classList.add('wrong');
  }
}

function updateProgressBar() {
  const progressPercent = ((currentQuestionIndex + 1) / questions.length) * 100;
  progressBar.style.width = `${progressPercent}%`;
}

function showResults() {
  quizContainer.classList.add('hide'); // Esconde o quiz
  resultsContainer.classList.remove('hide'); // Mostra os resultados
  resultsContainer.classList.add('page-enter'); // Anima a entrada dos resultados

  scoreText.innerText = `Você acertou ${score} de ${questions.length} perguntas!`;

  let message = '';
  const percentage = (score / questions.length) * 100;
  if (percentage >= 80) {
    message = 'Parabéns! Você é um verdadeiro Herói do Planeta! 🌍✨';
  } else if (percentage >= 50) {
    message = 'Muito bem! Você está no caminho certo para se tornar um guardião da natureza! 🌱';
  } else {
    message = 'Continue aprendendo! Cada pequena atitude faz uma grande diferença. 😊';
  }
  finalMessageText.innerText = message;
}