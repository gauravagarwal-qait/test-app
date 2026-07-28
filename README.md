# quiz-cli

A simple interactive command-line quiz game for learning JavaScript and Node.js basics.

## Project Overview

This repository contains a Node.js command-line quiz application. The app loads quiz questions from a JSON file, lets the user choose a category and question count, and then displays a score summary at the end.

## Features

- Interactive terminal quiz experience
- Category selection
- Question count selection
- Multiple-choice questions
- Score tracking and final results
- Review of incorrect answers
- Terminal color styling via ANSI escape codes
- Uses Node.js built-in modules only; no external dependencies are listed in `package.json`

## Installation Instructions

### Prerequisites
- Node.js **18.0.0 or newer**
- npm

### Steps
1. Clone the repository.
2. Change into the project directory.
3. Install dependencies:
   ```bash
   npm install
   ```

## Usage Instructions

Start the quiz with:

```bash
npm start
```

Or run the entry file directly:

```bash
node index.js
```

During the quiz:
- Choose a category from the list
- Choose how many questions you want to answer
- Enter the number of your answer for each question
- Press Enter to continue between questions
- Decide whether to play again after the results screen

## File Structure

The repository currently includes these files:

```text
README.md
colors.js
index.js
input.js
package.json
questions.json
quiz.js
```

### What each file does
- `index.js` - Main CLI entry point and quiz flow
- `quiz.js` - Quiz logic, scoring, and results display
- `input.js` - Readline-based user input helpers
- `colors.js` - ANSI color helper functions for terminal output
- `questions.json` - Quiz question data by category
- `package.json` - Project metadata and npm scripts
- `README.md` - Project documentation

## Dependencies

### Runtime
- Node.js built-in modules used in the source:
  - `node:fs/promises`
  - `node:url`
  - `node:path`
  - `node:readline`

### npm packages
- No external npm dependencies are declared in `package.json`

## Example Execution

Example session flow:

1. Run `npm start`
2. Select a category such as JavaScript Basics
3. Select the number of questions
4. Answer each multiple-choice question by entering a number
5. View your score and review any missed answers

## Configuration

The quiz content is stored in `questions.json`. Categories and question sets are defined there, including:
- Category name
- Question text
- Answer options
- Correct answer index
- Optional explanation text

Terminal colors are handled in `colors.js`, and user input behavior is defined in `input.js`.

## Contributing Guidelines

If you want to contribute:

1. Create a new branch
2. Make your changes
3. Verify the app still runs with `npm start`
4. Open a pull request

Keep changes consistent with the existing command-line quiz design and question data format.
