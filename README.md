# quiz-cli

## Overview

`quiz-cli` is a Node.js command-line quiz application for learning JavaScript. It provides an interactive terminal experience where users can choose a quiz category, set the number of questions, answer multiple-choice prompts, and review results at the end of the session.

The app is designed to run entirely in the terminal and uses color formatting to make the quiz flow easier to follow.

## Features

- Interactive command-line quiz experience
- Category-based question selection
- Customizable number of questions per quiz
- Multiple-choice answer handling
- Score tracking
- Answer history tracking
- Progress bar during the quiz
- Explanations shown for answers
- Review of incorrect answers at the end
- Replay support after finishing a round
- Terminal color formatting for improved readability

## Requirements

- Node.js `>=18.0.0`
- npm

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

   > This project currently does not list external dependencies, but running `npm install` will still prepare the project for use.

## Usage

Start the quiz application with:

```bash
npm start
```

This runs:

```bash
node index.js
```

When the app starts, you will be prompted to:

1. Choose a quiz category
2. Select the number of questions
3. Answer each multiple-choice question in the terminal
4. Review your score and incorrect answers
5. Replay the quiz if you want another round

### Example Execution

```bash
npm start
```

Example flow:

- Select a category such as **JavaScript Basics**
- Choose how many questions to answer
- Respond to each question from the terminal
- View your final score and explanation review

## Available Scripts

- `npm start`  
  Runs the quiz application with `node index.js`

- `npm test`  
  Runs the Node.js test runner with `node --test`

## Project Structure

Based on the repository contents, the main files are currently located at the repository root:

```text
index.js
quiz.js
input.js
colors.js
questions.json
README.md
package.json
```

### File Roles

- **index.js**  
  Main entry point. Loads quiz questions, displays the banner, handles category and question-count selection, runs the quiz loop, and manages replay flow.

- **quiz.js**  
  Contains the `Quiz` class. Handles question shuffling, progress tracking, scoring, answer history, progress rendering, final results, and review output.

- **input.js**  
  Provides terminal interaction helpers such as `createInterface`, `prompt`, `select`, `confirm`, and `pressEnter`.

- **colors.js**  
  Provides ANSI color utilities for terminal output.

- **questions.json**  
  Stores quiz data, including categories, answer options, correct answer indices, and explanations.

- **package.json**  
  Project metadata, scripts, and module configuration.

## Quiz Data Format

The quiz questions are stored in `questions.json` and organized by category.

Each question includes:

- A **question** prompt
- A list of **options**
- A **correct answer index**
- An **explanation**

Example structure:

```json
{
  "JavaScript Basics": [
    {
      "question": "Example question?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": 1,
      "explanation": "Why the correct answer is correct."
    }
  ]
}
```

### Categories

The repository summary indicates the following categories are available:

- JavaScript Basics
- Node.js Fundamentals
- General Programming

## License

This project is licensed under the MIT License.
