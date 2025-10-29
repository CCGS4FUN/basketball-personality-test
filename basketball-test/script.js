const questions = [
  "I love being the loud voice in the huddle or team chat.",
  "I feel energised when the crowd is cheering and the pressure is on.",
  "I’d rather focus quietly on my game than hype everyone up. (R)",
  "I enjoy leading team warm-ups or getting people pumped before a game.",
  "After a big match, I like to celebrate with the whole team.",
  "I prefer practising alone instead of with others. (R)",
  "I often take the lead when the team needs motivation.",
  "I get nervous before big games or when people are watching.",
  "I replay my mistakes in my head after a bad game.",
  "I stay calm and focused, even when we’re losing. (R)",
  "I worry that I’ll let my teammates down.",
  "My emotions can swing quickly depending on how the game is going."
];

const reverse = [2, 5, 9]; // reverse-scored question indexes
const container = document.getElementById("questions");

questions.forEach((q, i) => {
  const div = document.createElement("div");
  div.className = "border-b pb-3";
  div.innerHTML = `
    <label class="block font-medium mb-2">${i + 1}. ${q}</label>
    <select name="q${i + 1}" required class="border border-gray-300 rounded-md p-2 w-full focus:ring focus:ring-orange-200">
      <option value="">Select...</option>
      <option value="1">1 - Strongly Disagree</option>
      <option value="2">2</option>
      <option value="3">3 - Neutral</option>
      <option value="4">4</option>
      <option value="5">5 - Strongly Agree</option>
    </select>
  `;
  container.appendChild(div);
});

document.getElementById("quizForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  let values = questions.map((_, i) => parseInt(data.get(`q${i + 1}`)));

  // Reverse scoring
  reverse.forEach(i => values[i] = 6 - values[i]);

  const extraversion = values.slice(0, 7).reduce((a, b) => a + b, 0);
  const neuroticism = values.slice(7).reduce((a, b) => a + b, 0);

  let personality = "";
  if (extraversion >= 26) personality = "🏆 Team Leader (Extraverted)";
  else if (extraversion >= 18) personality = "⚖️ Balanced Player";
  else personality = "🎯 Quiet Strategist (Introverted)";

  if (neuroticism >= 20) personality += " + ❤️ Emotional Player";
  else if (neuroticism >= 13) personality += " + 😌 Steady Player";
  else personality += " + ❄️ Ice-Cool Player";

  const resultBox = document.getElementById("result");
  resultBox.innerHTML = `
    <h2 class="text-xl font-bold mb-3 text-green-700">Your Personality Result</h2>
    <p class="text-lg mb-2">${personality}</p>
    <p class="text-sm text-gray-600">Extraversion: ${extraversion} | Neuroticism: ${neuroticism}</p>
  `;
  resultBox.classList.remove("hidden");

  // Save to localStorage for admin
  const allResults = JSON.parse(localStorage.getItem("quizResults") || "[]");
  allResults.push({
    date: new Date().toLocaleString(),
    extraversion,
    neuroticism,
    personality
  });
  localStorage.setItem("quizResults", JSON.stringify(allResults));
});
