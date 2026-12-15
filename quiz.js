/* ===== Les questions : modifie ce tableau pour changer le quiz =====
   correct : position de la bonne réponse (0 = A, 1 = B, 2 = C, 3 = D)
   images  : une image par réponse, dans img/quiz/<nom>.jpg
   opinion : question à choix multiples, sans point */
const QUESTIONS = [
  { q: "Si Neybi doit choisir entre Messi et CR7, qui gagne ?",
    a: ["Messi", "Cristiano Ronaldo", "Neymar", "Mbappé"], correct: 1,
    images: ["messi", "ronaldo", "neymar", "mbappe"] },
  { q: "Quel club ne doit surtout pas être critiqué devant Neybi ?",
    a: ["FC Barcelone", "Manchester City", "Real Madrid", "PSG"], correct: 2,
    images: ["barcelone", "man-city", "real-madrid", "psg"] },
  { q: "Quel artiste a accompagné Neybi pendant une période difficile en 2024 ?",
    a: ["Ninho", "Werenoi", "Gazo", "Damso"], correct: 1,
    images: ["ninho", "werenoi", "gazo", "damso"] },
  { q: "Quelle est la couleur préférée de Neybi, celle qui compte particulièrement pour lui ?",
    a: ["Blanc", "Rouge", "Noir", "Bleu"], correct: 2,
    colors: ["#f4f0ea", "#d63447", "#000000", "#2f6fdb"] },
  { q: "Quel artiste Neybi écoute-t-il particulièrement ?",
    a: ["Ninho", "Dadju", "Tayc", "Franglish"], correct: 0,
    images: ["ninho", "dadju", "tayc", "franglish"] },
  { q: "Dans quelle ville Neybi est-il né ?",
    a: ["Douala", "Yaoundé", "Loum", "Nkongsamba"], correct: 2 },
  { q: "Quelle ville a le plus traumatisé Neybi ?",
    a: ["Douala", "Yaoundé", "Bafoussam", "Kribi"], correct: 1 },
  { q: "Quel événement familial survenu en 2025 Neybi affirme-t-il ne pas regretter ?",
    a: ["Avoir giflé son oncle paternel", "Avoir giflé son cousin maternel", "S’être battu avec son grand frère", "Avoir quitté le domicile familial"], correct: 0 },
  { q: "Que signifie « wesh » dans le langage de Neybi ?",
    a: ["Non", "Oui", "Peut-être", "Bonjour"], correct: 1 },
  { q: "Si tu devais décrire Neybi à quelqu’un qui ne l’a jamais rencontré, quels traits de caractère lui attribuerais-tu ?",
    a: ["Calme", "Introverti", "Extraverti", "Nuisible", "Mystérieux", "Imprévisible"], opinion: true },
  { q: "Quelle est la langue préférée de Neybi ?",
    a: ["Français", "Espagnol", "Anglais", "Portugais"], correct: 2 },
  { q: "Quel est le style musical préféré de Neybi ?",
    a: ["Trap", "Drill", "Djazz", "Pop"], correct: 0,
    bubble: { answer: 0, text: "Il aime tellement le Rap français !" } },
  { q: "Quel artiste a le plus bercé Neybi dans le rap ?",
    a: ["Ninho", "Niska", "Gazo", "Damso"], correct: 1,
    images: ["ninho", "niska", "gazo", "damso"] },
  { q: "Avant d’être connu sous le nom de Neybi, quel surnom lui donnait-on au collège ?",
    a: ["Niska", "Dadju", "Miguel", "Gazo"], correct: 1 },
  { q: "Quelles sont les origines de Neybi selon son village ?",
    a: ["Bafoussam", "Bangangté", "Bassa", "Ewondo"], correct: 1 },
  { q: "Quel âge Neybi va-t-il avoir cette année ?",
    a: ["23 ans", "21 ans", "18 ans", "Aucune de ces réponses n’est vraie"], correct: 3 },
  { q: "Quel est le fantasme de Neybi ?",
    a: ["Dans la voiture", "À la plage", "Plan à trois", "Sous l’eau de la piscine"], correct: 2 },
  { q: "Dans ses relations, Neybi est-il le plus souvent sorti avec des filles de quelle origine ?",
    a: ["Bangangté", "Douala", "Ewondo", "Bafang"], correct: 3 },
  { q: "Quel rappeur américain Neybi écoute-t-il le plus ?",
    a: ["Drake", "Travis Scott", "Meek Mill", "Lil Baby"], correct: 2,
    images: ["drake", "travis-scott", "meek-mill", "lil-baby"] },
  { q: "Que signifie NGBM ?",
    a: ["NGAMGA BEAUCLAIR MIGUEL", "NGAMGA BERNARD MICHEL", "NEYBI GLOBAL BUSINESS MANAGEMENT", "NGAMGA BLAISE MARTIN"], correct: 0 }
];

const APPRECIATIONS = [
  [18, "LÉGENDE ! Tu connais Neybi mieux que beaucoup de ses proches !"],
  [15, "Tu fais partie des vrais connaisseurs !"],
  [10, "Tu connais plutôt bien Neybi !"],
  [5, "Il te reste beaucoup à découvrir."],
  [0, "Tu connais Neybi seulement de nom !"]
];

const WHATSAPP = "237695033343";
const MAX = QUESTIONS.filter(q => !q.opinion).length;
const LETTERS = "ABCDEF";

const $ = id => document.getElementById(id);
const stage = $("stage"), form = $("answers"), feedback = $("feedback");
const validateBtn = $("validate"), nextBtn = $("next");

let index, results, locked;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function picture(slug, name) {
  const box = el("span", "choice-picture");
  const img = new Image();
  img.alt = "";
  img.onerror = () => {
    const initials = name.split(" ").map(w => w[0]).join("").slice(0, 2);
    box.classList.add("is-missing");
    box.textContent = initials;
  };
  img.src = `img/quiz/${slug}.jpg`;
  box.append(img);
  return box;
}

function showQuestion() {
  const item = QUESTIONS[index];
  locked = false;
  $("count").textContent = `Question ${index + 1} sur ${QUESTIONS.length}`;
  [...$("progress").children].forEach((bar, i) => {
    bar.className = i < index ? "done" : i === index ? "current" : "";
  });
  $("question").textContent = item.q;
  $("hint").textContent = item.opinion
    ? "Plusieurs réponses possibles. Aucune n’est fausse, et aucun point n’est en jeu."
    : "";

  form.replaceChildren();
  form.className = "answers" + (item.images ? " with-pictures" : "");
  item.a.forEach((name, i) => {
    const wrap = el("div", "choice-wrap");
    const label = el("label", "choice");
    const input = el("input");
    input.type = item.opinion ? "checkbox" : "radio";
    input.name = "answer";
    input.value = i;
    label.append(input);
    if (item.images) label.append(picture(item.images[i], name));
    const line = el("span", "choice-line");
    const key = el("span", "choice-key", LETTERS[i]);
    if (item.colors) {
      key.style.background = item.colors[i];
      key.classList.add("is-swatch");
      key.textContent = "";
    }
    line.append(key, el("span", "choice-name", name));
    label.append(line);
    wrap.append(label);
    if (item.bubble && item.bubble.answer === i) {
      const bubble = el("p", "glass-bubble", item.bubble.text);
      bubble.setAttribute("role", "status");
      wrap.append(bubble);
    }
    form.append(wrap);
  });

  feedback.textContent = "";
  feedback.className = "feedback";
  validateBtn.hidden = false;
  validateBtn.disabled = true;
  nextBtn.hidden = true;

  stage.classList.remove("enter");
  void stage.offsetWidth; // relance l'animation
  stage.classList.add("enter");
}

function selected() {
  return [...form.querySelectorAll("input:checked")].map(i => Number(i.value));
}

form.addEventListener("change", () => {
  if (locked) return;
  const picks = selected();
  validateBtn.disabled = picks.length === 0;
  const bubble = form.querySelector(".glass-bubble");
  if (bubble) bubble.classList.toggle("visible", picks.includes(QUESTIONS[index].bubble.answer));
});
form.addEventListener("submit", e => e.preventDefault());

validateBtn.addEventListener("click", () => {
  const item = QUESTIONS[index];
  const picks = selected();
  if (locked || picks.length === 0) return;
  locked = true;

  form.querySelectorAll("input").forEach((input, i) => {
    input.disabled = true;
    if (item.opinion) return;
    const label = input.closest("label");
    if (i === item.correct) label.classList.add("right");
    else if (input.checked) label.classList.add("wrong");
  });

  if (item.opinion) {
    results[index] = { traits: picks.map(i => item.a[i]) };
    feedback.textContent = "C’est noté, Neybi verra comment tu le décris.";
  } else {
    const ok = picks[0] === item.correct;
    results[index] = { ok };
    feedback.textContent = ok
      ? "Wesh, bonne réponse ! +1 point"
      : `T’es un faux… La bonne réponse : ${item.a[item.correct]}.`;
    feedback.classList.add(ok ? "good" : "bad");
  }

  validateBtn.hidden = true;
  nextBtn.hidden = false;
  nextBtn.querySelector("span").textContent =
    index === QUESTIONS.length - 1 ? "Voir mon score" : "Question suivante";
  nextBtn.focus({ preventScroll: true });
  nextBtn.scrollIntoView({ block: "nearest" });
});

nextBtn.addEventListener("click", () => {
  index++;
  if (index < QUESTIONS.length) {
    showQuestion();
    window.scrollTo({ top: 0 });
    $("question").focus({ preventScroll: true });
  } else {
    showResult();
  }
});

function score() {
  return results.filter(r => r.ok).length;
}

function showResult() {
  const points = score();
  stage.hidden = true;
  $("result").hidden = false;
  $("score").textContent = points;
  $("ring").style.setProperty("--share", points / MAX);
  $("verdict").textContent = APPRECIATIONS.find(([min]) => points >= min)[1];
  $("detail").textContent =
    `${points} bonne${points > 1 ? "s" : ""} réponse${points > 1 ? "s" : ""} sur ${MAX}`;
  window.scrollTo({ top: 0 });
  $("verdict").focus({ preventScroll: true });
}

$("share").addEventListener("click", () => {
  const lines = results.map((r, i) => {
    const answer = r.traits ? `👉 Je te trouve : ${r.traits.join(", ")}` : r.ok ? "✅" : "❌";
    return `Q${i + 1}. ${QUESTIONS[i].q}\n${answer}\n`;
  });
  const message = [
    "Heureux jour d’anniv à toi R’noi 🎉🖤💜 J’ai participé à ton quiz !",
    `📊 Score : ${score()}/${MAX}`,
    "",
    ...lines
  ].join("\n");
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});

function start() {
  index = 0;
  results = [];
  $("result").hidden = true;
  stage.hidden = false;
  showQuestion();
  window.scrollTo({ top: 0 });
}

$("restart").addEventListener("click", start);

QUESTIONS.forEach(() => $("progress").append(el("i")));
start();
