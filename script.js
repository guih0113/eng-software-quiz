const questions = [
  {
    "question": "Qual é a principal filosofia por trás da família de metodologias Crystal?",
    "options": [
      "Focar em processos rígidos e documentação detalhada.",
      "Valorizar a comunicação interpessoal e a adaptação do processo à equipe.",
      "Promover a automação completa do ciclo de vida do desenvolvimento.",
      "Garantir que a entrega de valor seja feita apenas no final do projeto."
    ],
    "correct": 1
  },
  {
    "question": "O nome 'Crystal' vem de uma analogia. Qual é essa analogia?",
    "options": [
      "Um cristal que pode ter muitas formas, representando a flexibilidade do método.",
      "Um cristal de gelo, pois os projetos devem ser 'leves' e se dissolver rapidamente.",
      "Um cristal de quartzo, que simboliza a solidez e a durabilidade.",
      "Uma estrutura transparente, para mostrar a clareza e a visibilidade do processo."
    ],
    "correct": 3
  },
  {
    "question": "Qual é um dos 'property' (propriedades) essenciais do Crystal Clear, a variação mais comum do modelo?",
    "options": [
      "Documentação extensa de todos os requisitos do projeto.",
      "Entrega frequente de funcionalidades testadas e funcionando.",
      "Reuniões diárias de status com o cliente.",
      "Uso obrigatório de uma ferramenta de gestão de projetos específica."
    ],
    "correct": 1
  },
  {
    "question": "Em que se baseia a 'color coding' (codificação de cores) do modelo Crystal?",
    "options": [
      "Na quantidade de documentação gerada pelo projeto.",
      "No tamanho da equipe e na criticidade do projeto.",
      "Na experiência dos desenvolvedores.",
      "No tipo de cliente com o qual a equipe está trabalhando."
    ],
    "correct": 1
  },
  {
    "question": "Qual dos seguintes é um dos princípios-chave do Manifesto Ágil que se alinha perfeitamente com a filosofia do Crystal?",
    "options": [
      "Indivíduos e interações mais que processos e ferramentas.",
      "Processos e ferramentas mais que indivíduos e interações.",
      "Documentação abrangente mais que software funcionando.",
      "Seguir um plano mais que responder a mudanças."
    ],
    "correct": 0
  },
  {
    "question": "O que o modelo Crystal considera a forma de comunicação mais eficiente?",
    "options": [
      "Documentos e e-mails.",
      "Videochamadas com equipes remotas.",
      "Comunicação face a face.",
      "Plataformas de mensagens instantâneas (chat)."
    ],
    "correct": 2
  }
]

let currentQuestion = 0;
let selectedAnswers = [];
let score = 0;

function initializeQuiz() {
  document.getElementById('totalQuestions').textContent = questions.length;
  showQuestion(0);
  updateProgress();
}

function showQuestion(questionIndex) {
  const container = document.getElementById('questionContainer');
  const question = questions[questionIndex];

  container.innerHTML = `
    <div class="question-container active">
      <div class="question-number">Questão ${questionIndex + 1} de ${questions.length}</div>
      <div class="question-text">${question.question}</div>
      <div class="options-container">
        ${question.options.map((option, index) => `
          <div class="option" onclick="selectOption(${index})" data-option="${index}">
            <div class="option-text">${option}</div>
          </div>
        `).join('')}
      </div>
      <button class="confirm-answer-btn" id="confirmBtn" onclick="confirmAnswer()" disabled>
        ✓ Confirmar Resposta
      </button>
    </div>
  `;

  // Restore previously selected answer if exists
  if (selectedAnswers[questionIndex] !== undefined) {
    // If question was already answered, show the feedback immediately
    setTimeout(() => {
      showAnswerFeedback(selectedAnswers[questionIndex]);
      document.getElementById('confirmBtn').classList.add('hidden');
    }, 100);
    document.getElementById('nextButton').disabled = false;
  } else {
    // Reset confirm button for new questions
    const confirmBtn = document.getElementById('confirmBtn');
    if (confirmBtn) {
      confirmBtn.classList.remove('hidden');
      confirmBtn.disabled = true;
    }
  }

  updateNavigationButtons();
  updateQuestionCounter();
}

function selectOption(optionIndex) {
  // Prevent selecting if question is already answered
  if (selectedAnswers[currentQuestion] !== undefined) {
    return;
  }

  // Remove previous selection
  document.querySelectorAll('.option').forEach(option => {
    option.classList.remove('selected');
  });

  // Add selection to clicked option
  const selectedOption = document.querySelector(`[data-option="${optionIndex}"]`);
  selectedOption.classList.add('selected');

  // Store temporary selection (not confirmed yet)
  window.tempSelectedAnswer = optionIndex;

  // Enable confirm button
  document.getElementById('confirmBtn').disabled = false;
}

function confirmAnswer() {
  if (window.tempSelectedAnswer === undefined) {
    return;
  }

  // Store the confirmed answer
  selectedAnswers[currentQuestion] = window.tempSelectedAnswer;

  // Show immediate feedback
  showAnswerFeedback(window.tempSelectedAnswer);

  // Hide confirm button and enable next button
  document.getElementById('confirmBtn').classList.add('hidden');
  document.getElementById('nextButton').disabled = false;

  // Clear temporary selection
  window.tempSelectedAnswer = undefined;
}

function showAnswerFeedback(selectedOptionIndex) {
  const options = document.querySelectorAll('.option');
  const correctAnswerIndex = questions[currentQuestion].correct;

  options.forEach((option, index) => {
    // Disable all options
    option.classList.add('disabled');

    if (index === correctAnswerIndex) {
      // Mark correct answer as green
      option.classList.add('correct');
    } else if (index === selectedOptionIndex) {
      // Mark selected wrong answer as red
      option.classList.add('incorrect');
    }

    // Remove hover effects
    option.style.pointerEvents = 'none';
  });

  // Update score if correct
  if (selectedOptionIndex === correctAnswerIndex) {
    score++;
  }
}

function nextQuestion() {
  if (selectedAnswers[currentQuestion] === undefined) {
    alert('Por favor, selecione e confirme uma resposta antes de continuar.');
    return;
  }

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    showQuestion(currentQuestion);
    updateProgress();
  } else {
    finishQuiz();
  }
}

function previousQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    showQuestion(currentQuestion);
    updateProgress();
  }
}

function updateNavigationButtons() {
  const prevButton = document.getElementById('prevButton');
  const nextButton = document.getElementById('nextButton');

  prevButton.disabled = currentQuestion === 0;

  if (currentQuestion === questions.length - 1) {
    nextButton.textContent = 'Finalizar Quiz';
    nextButton.disabled = selectedAnswers[currentQuestion] === undefined;
  } else {
    nextButton.textContent = 'Próxima →';
    nextButton.disabled = selectedAnswers[currentQuestion] === undefined;
  }
}

function updateQuestionCounter() {
  document.getElementById('currentQuestionNum').textContent = currentQuestion + 1;
}

function updateProgress() {
  const progress = ((currentQuestion + 1) / questions.length) * 100;
  document.getElementById('progressBar').style.width = progress + '%';
}

function finishQuiz() {
  // Hide quiz content and show results
  document.getElementById('questionContainer').style.display = 'none';
  document.querySelector('.quiz-navigation').style.display = 'none';
  document.getElementById('resultsContainer').classList.add('active');

  // Update results with final score
  const percentage = Math.round((score / questions.length) * 100);
  document.getElementById('finalScore').textContent = `${score}/${questions.length}`;
  document.getElementById('scorePercentage').textContent = `${percentage}%`;

  // Set results message based on score
  let message = '';
  if (percentage >= 80) {
    message = 'Excelente! Você tem um ótimo conhecimento sobre metodologias ágeis! 🎉';
  } else if (percentage >= 60) {
    message = 'Bom trabalho! Você tem uma base sólida, mas ainda há espaço para melhorias. 👍';
  } else if (percentage >= 40) {
    message = 'Você está no caminho certo! Continue estudando para aprimorar seus conhecimentos. 📚';
  } else {
    message = 'Continue estudando! As metodologias ágeis são muito valiosas para sua carreira. 💪';
  }

  document.getElementById('resultsMessage').textContent = message;
}

function restartQuiz() {
  currentQuestion = 0;
  selectedAnswers = [];
  score = 0;
  window.tempSelectedAnswer = undefined;

  // Reset UI
  document.getElementById('questionContainer').style.display = 'block';
  document.querySelector('.quiz-navigation').style.display = 'flex';
  document.getElementById('resultsContainer').classList.remove('active');

  // Restart quiz
  initializeQuiz();
}

// Initialize quiz when page loads
window.addEventListener('load', initializeQuiz);

// Add keyboard navigation
document.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowLeft' && !document.getElementById('prevButton').disabled) {
    previousQuestion();
  } else if (e.key === 'ArrowRight' && !document.getElementById('nextButton').disabled) {
    nextQuestion();
  } else if (e.key >= '1' && e.key <= '5') {
    const optionIndex = parseInt(e.key) - 1;
    if (optionIndex < questions[currentQuestion].options.length) {
      selectOption(optionIndex);
    }
  } else if (e.key === 'Enter') {
    const confirmBtn = document.getElementById('confirmBtn');
    if (confirmBtn && !confirmBtn.disabled && !confirmBtn.classList.contains('hidden')) {
      confirmAnswer();
    }
  }
});