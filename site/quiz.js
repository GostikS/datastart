/* ===== Мини-тест: данные вопросов =====
   Каждый вариант добавляет баллы проектам: A — анализ данных,
   B — чат-бот, C — распознавание изображений. */
const questions = [
  {
    text: "Что тебе кажется интереснее всего?",
    options: [
      { label: "Находить закономерности в таблицах и рисовать графики", score: "A" },
      { label: "Общаться с программой и учить её отвечать", score: "B" },
      { label: "Смотреть, как компьютер «видит» картинки", score: "C" }
    ]
  },
  {
    text: "Как ты относишься к математике?",
    options: [
      { label: "Опасаюсь её и хочу начать мягко", score: "A" },
      { label: "Нормально, готов(а) разбираться понемногу", score: "B" },
      { label: "Не боюсь, любопытно копнуть глубже", score: "C" }
    ]
  },
  {
    text: "Сколько времени в неделю можешь уделять проекту?",
    options: [
      { label: "2–3 часа", score: "A" },
      { label: "4–6 часов", score: "B" },
      { label: "Больше 6 часов", score: "C" }
    ]
  },
  {
    text: "Какой результат тебя порадует больше всего?",
    options: [
      { label: "Понятный отчёт с выводами и графиками", score: "A" },
      { label: "Работающий помощник, с которым можно поговорить", score: "B" },
      { label: "Наглядная демонстрация с примерами и ошибками модели", score: "C" }
    ]
  }
];

/* Тексты результатов */
const results = {
  A: { title: "Тебе подойдёт: анализ открытого датасета", text: "Это самый мягкий старт: минимум теории, быстрый видимый результат и возможность освоиться с Python без спешки.", id: "project-a" },
  B: { title: "Тебе подойдёт: чат-бот на готовой модели", text: "Проект даёт баланс между кодом и творчеством. Нужно будет разобраться с установкой и работой с текстом, но сложной математики не потребуется.", id: "project-b" },
  C: { title: "Тебе подойдёт: распознавание изображений", text: "Проект сложнее, но наглядный. Если времени мало, можно начать с первого проекта и вернуться к этому позже.", id: "project-c" }
};

/* ===== Состояние теста ===== */
let current = 0;          // номер текущего вопроса
const answers = [];       // выбранные варианты (индексы)

/* Ссылки на элементы страницы */
const elStep = document.getElementById("quiz-step");
const elQuestion = document.getElementById("quiz-question");
const elOptions = document.getElementById("quiz-options");
const elProgress = document.getElementById("progress");
const btnNext = document.getElementById("btn-next");
const btnBack = document.getElementById("btn-back");
const elBody = document.getElementById("quiz-body");
const elResult = document.getElementById("quiz-result");

/* Отрисовка текущего вопроса */
function renderQuestion() {
  const q = questions[current];
  elStep.textContent = "Вопрос " + (current + 1) + " из " + questions.length;
  elQuestion.textContent = q.text;
  elProgress.style.width = (current / questions.length * 100) + "%";
  elOptions.innerHTML = "";

  q.options.forEach(function (opt, i) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "option";
    b.textContent = opt.label;
    b.setAttribute("aria-pressed", answers[current] === i ? "true" : "false");
    b.addEventListener("click", function () {
      answers[current] = i;
      renderQuestion();
    });
    elOptions.appendChild(b);
  });

  btnNext.disabled = answers[current] === undefined;
  btnNext.textContent = current === questions.length - 1 ? "Показать результат" : "Далее";
  btnBack.hidden = current === 0;
}

/* Подсчёт баллов и показ результата */
function showResult() {
  const total = { A: 0, B: 0, C: 0 };
  answers.forEach(function (ans, qi) {
    total[questions[qi].options[ans].score]++;
  });
  /* Побеждает проект с наибольшим числом баллов; при равенстве — более лёгкий */
  let best = "A";
  ["B", "C"].forEach(function (k) { if (total[k] > total[best]) best = k; });

  const r = results[best];
  document.getElementById("result-title").textContent = r.title;
  document.getElementById("result-text").textContent = r.text;
  document.getElementById("result-link").setAttribute("href", "#" + r.id);

  /* Подсветить карточку рекомендованного проекта */
  document.querySelectorAll(".project").forEach(function (p) {
    p.classList.toggle("recommended", p.id === r.id);
  });

  elProgress.style.width = "100%";
  elBody.hidden = true;
  elResult.hidden = false;
}

/* Обработчики кнопок */
btnNext.addEventListener("click", function () {
  if (current < questions.length - 1) { current++; renderQuestion(); }
  else { showResult(); }
});
btnBack.addEventListener("click", function () {
  if (current > 0) { current--; renderQuestion(); }
});
document.getElementById("btn-restart").addEventListener("click", function () {
  current = 0;
  answers.length = 0;
  document.querySelectorAll(".project").forEach(function (p) { p.classList.remove("recommended"); });
  elResult.hidden = true;
  elBody.hidden = false;
  renderQuestion();
});

/* Запуск */
renderQuestion();
