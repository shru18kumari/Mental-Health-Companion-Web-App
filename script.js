const moodData = {
  happy: {
    quotes: [
      "Happiness is not something ready made. It comes from your own actions.",
      "Keep shining, the world needs your light! 🌟",
      "The more you celebrate your life, the more there is in life to celebrate."
    ],
    english: ["Dance The Night – Dua Lipa", "Happy – Pharrell Williams", "Uptown Funk – Bruno Mars"],
    hindi: ["Nashe Si Chadh Gayi – Befikre", "Gallan Goodiyan – Dil Dhadakne Do", "Dil Dhadakne Do – Title Track"]
  },
  sad: {
    quotes: [
      "This too shall pass. 🌈",
      "Crying is not a weakness, it's a way of letting go.",
      "Every storm runs out of rain."
    ],
    english: ["Flowers – Miley Cyrus", "Someone Like You – Adele", "Let Her Go – Passenger"],
    hindi: ["O Maahi – Dunki", "Channa Mereya – Ae Dil Hai Mushkil", "Tum Hi Ho – Aashiqui 2"]
  },
  stressed: {
    quotes: [
      "Take a deep breath. You're doing the best you can.",
      "Don't let your mind bully your body into stress.",
      "Peace begins with a deep breath."
    ],
    english: ["Calm Down – Rema & Selena Gomez", "Weightless – Marconi Union", "Wake Me Up – Avicii"],
    hindi: ["Kabira – Yeh Jawaani Hai Deewani", "Ilahi – Yeh Jawaani Hai Deewani", "Agar Tum Saath Ho – Tamasha"]
  },
  angry: {
    quotes: [
      "For every minute you are angry, you lose sixty seconds of peace.",
      "Anger doesn’t solve anything, it builds nothing.",
      "Breathe, and let go. You don’t always have to react."
    ],
    english: ["Counting Stars – OneRepublic", "Good Feeling – Flo Rida", "Wake Me Up – Avicii"],
    hindi: ["Malhari – Bajirao Mastani", "Sultan Title Track", "Zinda – Bhaag Milkha Bhaag"]
  },
  calm: {
    quotes: [
      "Calm mind brings inner strength and self-confidence.",
      "Keep calm, you are stronger than you think.",
      "Peace begins with a smile. 🙂"
    ],
    english: ["Lofi Girl – 24/7 Lofi", "Relaxing Piano Music", "LoFi HipHop Radio"],
    hindi: ["Tum Hi Ho – Aashiqui 2", "Raabta – Agent Vinod", "Khuda Jaane – Bachna Ae Haseeno"]
  }
};

function showMood() {
  const mood = document.getElementById("moodSelect").value;
  const quoteEl = document.getElementById("quote");
  const musicEl = document.getElementById("music");

  if (mood && moodData[mood]) {
    const randomQuote = moodData[mood].quotes[Math.floor(Math.random() * moodData[mood].quotes.length)];
    quoteEl.style.opacity = 0;
    setTimeout(() => {
      quoteEl.innerText = randomQuote;
      quoteEl.style.opacity = 1;
    }, 300);

    let englishSongs = moodData[mood].english.map(song => `<li>${song}</li>`).join("");
    let hindiSongs = moodData[mood].hindi.map(song => `<li>${song}</li>`).join("");

    musicEl.innerHTML = `
      <div class="song-section">
        <h3>🎶 English Songs</h3>
        <ul class="song-list">${englishSongs}</ul>
      </div>
      <div class="song-section">
        <h3>🎶 Hindi Songs</h3>
        <ul class="song-list">${hindiSongs}</ul>
      </div>
    `;
  } else {
    quoteEl.innerText = "";
    musicEl.innerHTML = "";
  }
}

/* --- Journal --- */
function saveJournal() {
  const text = document.getElementById("journalInput").value.trim();
  if (!text) return;

  let entries = JSON.parse(localStorage.getItem("journalEntries")) || [];
  const newEntry = { id: Date.now(), text, date: new Date().toLocaleString() };
  entries.push(newEntry);
  localStorage.setItem("journalEntries", JSON.stringify(entries));
  displayEntries();
  document.getElementById("journalInput").value = "";
}

function displayEntries() {
  let entries = JSON.parse(localStorage.getItem("journalEntries")) || [];
  let savedEl = document.getElementById("savedJournal");
  savedEl.innerHTML = "";
  entries.forEach(entry => {
    let div = document.createElement("div");
    div.className = "entry";
    div.innerHTML = `
      <b>${entry.date}</b><br>${entry.text}
      <div class="entry-buttons">
        <button onclick="editEntry(${entry.id})">✏ Edit</button>
        <button onclick="deleteEntry(${entry.id})">🗑 Delete</button>
      </div>
    `;
    savedEl.appendChild(div);
  });
}

function editEntry(id) {
  let entries = JSON.parse(localStorage.getItem("journalEntries")) || [];
  let entry = entries.find(e => e.id === id);
  if (!entry) return;
  let newText = prompt("Edit your entry:", entry.text);
  if (newText !== null && newText.trim() !== "") {
    entry.text = newText.trim();
    localStorage.setItem("journalEntries", JSON.stringify(entries));
    displayEntries();
  }
}

function deleteEntry(id) {
  let entries = JSON.parse(localStorage.getItem("journalEntries")) || [];
  entries = entries.filter(e => e.id !== id);
  localStorage.setItem("journalEntries", JSON.stringify(entries));
  displayEntries();
}

/* --- Exercises --- */
const exercises = {
  "Breathing Exercise": "Close your eyes, take a deep breath for 4 seconds, hold for 4 seconds, and exhale slowly. Repeat.",
  "Neck Stretch": "Slowly tilt your head left and right. Hold each side for 10 seconds.",
  "Shoulder Roll": "Roll your shoulders forward 5 times, then backward 5 times.",
  "Hand Stretch": "Stretch your fingers wide, then relax. Repeat 5 times.",
  "Walk": "Take a 5-minute walk around your room or outside."
};

function loadExercises() {
  let listEl = document.getElementById("exerciseList");
  listEl.innerHTML = "";
  for (let ex in exercises) {
    let btn = document.createElement("button");
    btn.innerText = ex;
    btn.onclick = () => showExercise(ex);
    listEl.appendChild(btn);
  }
}

function showExercise(ex) {
  let detailEl = document.getElementById("exerciseDetail");
  detailEl.innerHTML = `<b>${ex}</b><br>${exercises[ex]}<br><br>
    <button onclick="startTimer(60)">⏱ Start 1-min Timer</button>`;
  detailEl.classList.add("show");
}

/* --- Timer --- */
let timerInterval;
function startTimer(seconds) {
  clearInterval(timerInterval);
  let timeLeft = seconds;
  let timerEl = document.getElementById("timer");
  timerEl.innerText = `⏳ ${timeLeft}s left`;

  timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.innerText = `⏳ ${timeLeft}s left`;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      timerEl.innerText = "✅ Done! Great job 🎉";
    }
  }, 1000);
}

window.onload = function () {
  displayEntries();
  loadExercises();
};
