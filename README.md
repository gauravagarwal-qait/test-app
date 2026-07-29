# Quiz CLI

An interactive command-line quiz game for learning JavaScript.

## Overview

**Quiz CLI** is a Node.js-based terminal application that lets users test their knowledge through a multiple-choice quiz experience. It loads quiz data from JSON, presents a category selection menu, asks the user how many questions they want to answer, runs through the quiz, displays results, and offers the option to play again.

The project uses ES modules, built-in Node.js APIs, and simple ANSI terminal styling to keep the application lightweight and dependency-free.

## Features

- Interactive command-line quiz experience
- Category selection before starting the quiz
- Choice of question count based on available questions
- Randomized question order using shuffling
- Score tracking during the quiz
- Progress display while answering questions
- Immediate feedback after each answer
- Final results summary with performance message
- Review of incorrect answers after completion
- Readline-based input helpers for consistent terminal interaction
- ANSI color helpers for readable terminal output
- Questions organized by category in JSON format

## Prerequisites

- **Node.js 18.0.0 or later**

The repository specifies:

- `engines.node: >=18.0.0`

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/gauravagarwal-qait/test-app.git
   cd test-app
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

   > The project does not rely on third-party runtime packages in the visible files, but running `npm install` will set up the project as usual.

## Usage

Start the quiz app with:

```bash
npm start
```

This runs:

```bash
node index.js
```

When launched, the app:

1. Shows a banner
2. Loads questions from JSON
3. Prompts you to choose a category
4. Prompts you to choose the number of questions
5. Runs the quiz loop
6. Displays your score and incorrect answers
7. Asks whether you want to play again

## Available Commands

From `package.json`:

- **Start the app**
  ```bash
  npm start
  ```

- **Run tests**
  ```bash
  npm test
  ```

  This executes:
  ```bash
  node --test
  ```

## Quiz Categories

The question bank includes the following categories:

### JavaScript Basics
Questions about core JavaScript concepts, such as:

- `const`, `let`, and `var`
- Array methods
- Strict equality
- Primitive vs non-primitive values
- `typeof null`

### Node.js Fundamentals
Questions about Node.js and runtime basics, such as:

- File system module usage
- The Node.js event loop
- Project initialization
- `process.argv`
- ES module import syntax

### General Programming
Questions covering broader programming concepts, such as:

- API
- Recursion
- JSON
- Callback functions
- Version control

## Project Structure

Observed repository structure:

```text
README.md
package.json
index.js
quiz.js
input.js
colors.js
questions.json
```

### File Roles

- **`index.js`** — main application entry point
- **`quiz.js`** — quiz game logic and results handling
- **`input.js`** — readline-based input helpers
- **`colors.js`** — ANSI color and style helpers for terminal output
- **`questions.json`** — quiz question data organized by category
- **`package.json`** — project metadata, scripts, and engine requirements

## Data Format / Extending Questions

The quiz data is stored in `questions.json` under a `categories` object.

Each category contains:

- `name` — display name for the category
- `questions` — array of question objects

Each question object includes:

- `question` — the question text
- `options` — array of answer choices
- `answer` — the zero-based index of the correct option
- `explanation` — short explanation shown after answering

### Example Structure

```json
{
  "categories": {
    "exampleCategory": {
      "name": "Example Category",
      "questions": [
        {
          "question": "Example question?",
          "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
          "answer": 1,
          "explanation": "Why option 2 is correct."
        }
      ]
    }
  }
}
```

### Adding New Questions

To extend the quiz:

1. Open `questions.json`
2. Add a new category or append questions to an existing category
3. Make sure:
   - `options` is an array of strings
   - `answer` matches the correct option index
   - `explanation` is included if you want post-answer feedback

## Configuration

Project metadata from `package.json`:

- **Name:** `quiz-cli`
- **Version:** `1.0.0`
- **Description:** An interactive command-line quiz game for learning JavaScript
- **Main entry:** `index.js`
- **Module type:** `module`
- **License:** `MIT`
- **Keywords:** `cli`, `quiz`, `game`, `educational`

### Environment

The app is designed for Node.js 18+ and uses built-in modules such as:

- `node:fs/promises`
- `node:url`
- `node:path`
- `node:readline`

## How It Works

At a high level, the application:

- Creates a readline interface for terminal input
- Loads quiz data from the JSON file
- Displays a welcome banner
- Lets the user choose a category and question count
- Shuffles questions for the selected category
- Tracks the current score and selected answers
- Shows progress during the quiz
- Displays a final score summary
- Reviews incorrectly answered questions
- Prompts the user to play again

## Known Issues / Notes

- The visible repository structure places the core files at the repository root:
  - `input.js`
  - `quiz.js`
  - `colors.js`
  - `questions.json`

  However, the application code in `index.js` imports from:

  - `./src/input.js`
  - `./src/quiz.js`
  - `./src/colors.js`

  and loads questions from:

  - `data/questions.json`

  This path mismatch should be resolved for the app to run correctly unless the actual runtime structure differs from the visible repository listing.

- The quiz logic in `quiz.js` shuffles questions before starting each round, so question order may vary between runs.

## Contributing

Contributions are welcome. If you want to improve the quiz or fix repository path issues:

1. Fork the repository
2. Create a new branch
3. Make your changes
4. Test locally
5. Submit a pull request

### Suggested contribution areas

- Fixing the import/file path mismatch
- Adding more quiz categories or questions
- Improving terminal UX
- Expanding test coverage
- Refining output styling and result summaries

## License

This project is licensed under the **MIT License**.
