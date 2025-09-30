const express = require("express");
const axios = require("axios");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

let leaderboard = [];

// start page render
app.get("/", (req, res) => {
  res.render("startpage");
});

// main quiz page render
app.get("/quiz", (req, res) => {
  res.render("index");
});

// end page rendder
    // shows the leaderboard as well 
app.get("/end", (req, res) => {
  res.render("endpage", { leaderboard });
});

// gets the quiz questions from t
app.get("/questions", async (req, res) => {
  try {
    const response = await axios.get(
      "https://opentdb.com/api.php?amount=50"
    );

    // asks the questions
        // correct answer gives a point 
    const questions = response.data.results.map(q => {
      const answers = [
        q.incorrect_answers.map(a => ({ text: a, correct: false })),
        { text: q.correct_answer, correct: true }
      ];
      // Shuffle answers
      answers.sort(() => Math.random() - 0.5);

      return {
        question: q.question,
        answers
      };
    });

    res.json(questions);
  } 

  catch (err) {
    console.error("Error fetching questions:", err.message);
    res.status(500).json({ error: "Failed to fetch questions" });
  }
});

// submits the score at the end of the game
app.post("/submit", (req, res) => {
  const { playerName, score } = req.body;

  if (!playerName || score === undefined) {
    return res.status(400).json({ error: "Missing name or score" });
  }

  leaderboard.push({ name: playerName, score });
  leaderboard.sort((a, b) => b.score - a.score);

  res.status(200).json({ success: true });
});

// creates a leaderboard
app.get("/leaderboard", (req, res) => {
  res.json(leaderboard);
});

// starts the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
