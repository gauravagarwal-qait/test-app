# quiz-cli

## Project Overview

`quiz-cli` is an interactive command-line quiz game built with Node.js. It lets a user choose a quiz category, answer multiple-choice questions, see immediate feedback, and review incorrect answers at the end of the quiz.

The repository currently contains the application source files at the project root and a `questions.json` file with the quiz content.

## Features

- Interactive terminal-based quiz experience
- Category selection from the available question sets
- Choice of how many questions to answer per round
- Randomized question order
- Immediate correct/incorrect feedback
- Explanations shown after each question when available
- Final score summary with a performance message
- Review of incorrect answers after the quiz
- Replay option to start another round
- ANSI terminal coloring without external packages

## Installation Instructions

### Prerequisites

- Node.js `>=18.0.0`

### Setup

1. Clone the repository.
2. Change into the project directory.
3. No external npm dependencies are required.

Example:

```bash
git clone <repo-url>
cd test-app
```

## Usage Instructions

Run the quiz with the provided npm script:

```bash
npm start
```

You can also run the entry file directly:

```bash
node index.js
```

Follow the on-screen prompts to:

1. Choose a category
2. Choose how many questions to answer
3. Select your answer for each question by entering the option number
4. Review your score and optionally play again

## File Structure

```text
README.md         Project documentation
package.json      Project metadata and npm scripts
index.js          Main application entry point
quiz.js           Quiz game logic
input.js          Terminal input helpers
colors.js          ANSI color helper utilities
questions.json     Quiz question bank
```

## Dependencies

### Runtime dependencies

- None outside of Node.js built-in modules

### Built-in Node.js modules used

- `node:fs/promises`
- `node:url`
- `node:path`
- `node:readline`

## Example Execution

```bash
npm start
```

Example flow:

- Select a category such as JavaScript Basics
- Choose to answer all questions, 3 questions, or 5 questions when available
- Enter the number for each answer choice
- View the final score and review any incorrect answers
- Decide whether to play again

## Configuration

- Quiz content is defined in `questions.json`
- Categories currently included in the question bank are:
  - JavaScript Basics
  - Node.js Fundamentals
  - General Programming
- The application uses ESM (`"type": "module"`) and expects Node.js 18 or newer

## Contributing Guidelines

If you want to contribute:

1. Create a new branch for your changes.
2. Keep changes focused and aligned with the existing Node.js ESM codebase.
3. Verify the app still runs with `npm start`.
4. Open a pull request with a clear description of the change.
