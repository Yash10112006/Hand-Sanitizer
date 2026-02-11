// ============================================================
// Chemistry Experiment Learning Portal - Shared Script
// Handles: mobile navigation, quiz logic, image modal,
// accordion Q&A, and safety tips toggle.
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initYearInFooter();
  initSafetyTipsToggle();
  initImageModal();
  initAccordion();
  initQuiz();
});

// ------------------------------------------------------------+
// Mobile Navigation Toggle
// ------------------------------------------------------------+

function initMobileNav() {
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  if (!navToggle || !mainNav) return;

  navToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });
}

// ------------------------------------------------------------+
// Dynamic year in footer
// ------------------------------------------------------------+

function initYearInFooter() {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}

// ------------------------------------------------------------+
// Show / Hide Safety Tips (Procedure page)
// ------------------------------------------------------------+

function initSafetyTipsToggle() {
  const button = document.getElementById("toggleSafetyTips");
  const tips = document.getElementById("safetyTips");

  if (!button || !tips) return;

  button.addEventListener("click", () => {
    const isHidden = tips.classList.toggle("hidden");
    button.textContent = isHidden ? "Show Safety Tips" : "Hide Safety Tips";
  });
}

// ------------------------------------------------------------+
// Image Modal Popup (Media page)
// ------------------------------------------------------------+

function initImageModal() {
  const images = document.querySelectorAll(".gallery-image");
  const modal = document.getElementById("imageModal");
  const modalImage = document.getElementById("modalImage");
  const modalCaption = document.getElementById("modalCaption");
  const modalClose = document.getElementById("modalClose");

  if (!images.length || !modal || !modalImage || !modalCaption) return;

  const backdrop = modal.querySelector(".modal-backdrop");

  const closeModal = () => {
    modal.classList.add("hidden");
  };

  images.forEach((img) => {
    img.addEventListener("click", () => {
      modalImage.src = img.src;
      modalImage.alt = img.alt || "Expanded image";
      modalCaption.textContent = img.dataset.caption || img.alt || "";
      modal.classList.remove("hidden");
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (backdrop) {
    backdrop.addEventListener("click", closeModal);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });
}

// ------------------------------------------------------------+
// Accordion for Q&A (Quiz page or others)
// ------------------------------------------------------------+

function initAccordion() {
  const accordionItems = document.querySelectorAll(".accordion-item");
  if (!accordionItems.length) return;

  accordionItems.forEach((item) => {
    const header = item.querySelector(".accordion-header");
    if (!header) return;

    header.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");

      // Close all items first for single-open behavior
      accordionItems.forEach((i) => i.classList.remove("open"));

      if (!isOpen) {
        item.classList.add("open");
      }
    });
  });
}

// ------------------------------------------------------------+
// Quiz Logic (5 questions, score & restart)
// ------------------------------------------------------------+

function initQuiz() {
  const quizContainer = document.querySelector(".quiz-container");
  if (!quizContainer) return; // Only run on quiz page

  const questionText = quizContainer.querySelector(".quiz-question");
  const optionsList = quizContainer.querySelector(".quiz-options");
  const statusText = quizContainer.querySelector(".quiz-status");
  const nextBtn = quizContainer.querySelector("#quizNext");
  const restartBtn = quizContainer.querySelector("#quizRestart");
  const resultBox = quizContainer.querySelector(".quiz-result");

  if (!questionText || !optionsList || !nextBtn || !restartBtn) {
    // If the expected structure is not present, do not proceed.
    return;
  }

  /** @type {{question: string, options: string[], answerIndex: number}[]} */
  const questions = [
    {
      question:
        "What final alcohol concentration should an ethanol-based WHO hand sanitizer reach after dilution?",
      options: [
        "60% v/v",
        "70% v/v",
        "80% v/v",
        "95% v/v",
      ],
      answerIndex: 2,
    },
    {
      question:
        "Why is 3% hydrogen peroxide included in the formulation?",
      options: [
        "It raises the final alcohol content",
        "It neutralizes bacterial spores residing in packaging",
        "It thickens the product without carbomer",
        "It provides a pleasant scent",
      ],
      answerIndex: 1,
    },
    {
      question:
        "What is the primary role of glycerol in the hand sanitizer recipe?",
      options: [
        "Improve skin feel by retaining moisture",
        "React with peroxide to create foam",
        "Increase alcohol evaporation rate",
        "Serve as the main antimicrobial agent",
      ],
      answerIndex: 0,
    },
    {
      question:
        "How long should freshly filled bottles remain in quarantine before distribution?",
      options: [
        "24 hours",
        "48 hours",
        "72 hours",
        "One week",
      ],
      answerIndex: 2,
    },
    {
      question:
        "Which practice best minimizes fire risk while transferring large volumes of ethanol?",
      options: [
        "Leave containers uncapped for ventilation",
        "Work near active heating elements to speed evaporation",
        "Ground metal equipment and eliminate ignition sources",
        "Store ethanol next to oxidizing agents for rapid access",
      ],
      answerIndex: 2,
    },
  ];

  let currentIndex = 0;
  let score = 0;

  function renderQuestion() {
    const current = questions[currentIndex];
    questionText.textContent = current.question;

    // Clear existing options
    optionsList.innerHTML = "";

    current.options.forEach((opt, index) => {
      const li = document.createElement("li");
      li.className = "quiz-option";

      const label = document.createElement("label");
      label.style.display = "flex";
      label.style.alignItems = "center";
      label.style.gap = "0.5rem";
      label.style.width = "100%";

      const input = document.createElement("input");
      input.type = "radio";
      input.name = "quizOption";
      input.value = String(index);

      const span = document.createElement("span");
      span.textContent = opt;

      label.appendChild(input);
      label.appendChild(span);
      li.appendChild(label);
      optionsList.appendChild(li);
    });

    if (statusText) {
      statusText.textContent = `Question ${currentIndex + 1} of ${
        questions.length
      }`;
    }

    // Reset result / button state between questions
    if (currentIndex === questions.length - 1) {
      nextBtn.textContent = "Finish Quiz";
    } else {
      nextBtn.textContent = "Next Question";
    }
  }

  function getSelectedAnswerIndex() {
    const checkedInput = optionsList.querySelector(
      "input[name='quizOption']:checked"
    );
    if (!checkedInput) return null;
    return Number(checkedInput.value);
  }

  function showFinalResult() {
    const total = questions.length;
    const percentage = Math.round((score / total) * 100);

    if (resultBox) {
      resultBox.innerHTML = `You scored <span>${score}/${total}</span> (${percentage}%).`;
    }
  }

  function resetQuiz() {
    currentIndex = 0;
    score = 0;
    if (resultBox) {
      resultBox.textContent = "";
    }
    renderQuestion();
  }

  nextBtn.addEventListener("click", () => {
    const selectedIndex = getSelectedAnswerIndex();
    if (selectedIndex === null) {
      // Basic guard: require an answer before proceeding
      alert("Please select an option before continuing.");
      return;
    }

    if (selectedIndex === questions[currentIndex].answerIndex) {
      score += 1;
    }

    if (currentIndex < questions.length - 1) {
      currentIndex += 1;
      renderQuestion();
    } else {
      showFinalResult();
      // Optionally scroll result into view
      if (resultBox && typeof resultBox.scrollIntoView === "function") {
        resultBox.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  });

  restartBtn.addEventListener("click", () => {
    resetQuiz();
  });

  // Initial render
  renderQuestion();
}

