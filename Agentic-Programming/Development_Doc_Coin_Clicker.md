# Development Document: Coin Clicker Enhancement

**Course/lab:** Object-Oriented Programming — Programming with AI Coding Agents  
**GitHub lab folder:** [Agentic-Programming](https://github.com/gbajwa05/Object-Oriented-Programming/tree/main/Agentic-Programming) (publication pending)  
**Starting example:** [Official Phaser Coin Clicker example](https://phaser.io/oss/examples/v4.1.0/games/coin%20clicker/view/coin-clicker)  
**Project type:** Browser-based Phaser mini-game

## 1. Purpose

### Project overview

I will improve the official Phaser **Coin Clicker** game example using object-oriented design and a programmer-in-the-loop workflow with AI coding agents. The official example is a fast-paced mini-game that demonstrates falling objects, Arcade Physics, timed events, high-score tracking through the Registry, and scene transitions.

The starting example already contains the basic game framework and several scenes: boot, preloader, main menu, gameplay, and game over. My work will reorganize and extend the example so that important responsibilities are represented by focused classes and services rather than being concentrated in one gameplay file.

The completed application will allow the player to click or collect falling coins, earn points, avoid harmful objects, survive for a limited time, and restart after the game ends. The project will add a clearer scoring system, difficulty progression, lives or health, improved game-state handling, and a persistent high-score display.

This project uses an official Phaser example as its required foundation. It is not a completely unrelated proposal and does not modify any previous class assignment.

### Online references

- Official Games examples page: https://phaser.io/oss/examples/v4.1.0/games
- Official Coin Clicker example: https://phaser.io/oss/examples/v4.1.0/games/coin%20clicker/view/coin-clicker
- Phaser documentation: https://www.phaser.io/oss/docs/
- Model Context Protocol introduction: https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro

### Learning objectives

This project will demonstrate that I can:

1. Use an existing framework example as a starting point for a larger application.
2. Design classes with focused responsibilities using the Single Responsibility Principle.
3. Use small interfaces or contracts following the Interface Segregation Principle.
4. Separate game rules from scene setup, rendering, and input handling.
5. Use multiple AI agents with different responsibilities to implement, evaluate, and test the project.
6. Validate an AI-assisted application through human review, repeatable tests, and visible evidence.

## 2. Design

### Existing foundation

The official Coin Clicker example will be treated as the baseline implementation. Its existing scene structure will be preserved where useful:

- `Boot` initializes the game.
- `Preloader` loads assets.
- `MainMenu` starts the game.
- `ClickerGame` runs the main gameplay loop.
- `GameOver` displays the result and allows another attempt.

The project will improve the organization and behavior around these scenes instead of deleting the working foundation and starting over.

### Core gameplay

1. The player opens the game and sees the main menu.
2. The player selects Start Game.
3. Coins and harmful objects fall from the top of the play area.
4. The player clicks or collects coins to earn points.
5. Harmful objects reduce health or lives.
6. The game becomes more difficult as the score or elapsed time increases.
7. The round ends when the timer expires or the player loses all health.
8. The final score is compared with the stored high score.
9. The game-over scene displays the final score, high score, and restart option.

### Inputs and outputs

| Category | Specification |
|---|---|
| Pointer input | Click or tap falling coins and interact with menu buttons |
| Keyboard input | Optional Escape key for pause and R key for restart |
| Game input | Falling-object positions, object type, spawn timing, and difficulty settings |
| Visual output | Coins, hazards, score, timer, health/lives, difficulty, and result messages |
| State output | Main menu, playing, paused, game over, and restart states |
| Evidence output | Screenshots or GIF showing gameplay, score changes, difficulty progression, and game over |

### Required improvements

The following improvements are required beyond the basic example:

- Add a `ScoreManager` rather than updating score in several unrelated locations.
- Add a `TimerManager` responsible for countdown behavior and timeout events.
- Add a `DifficultyManager` that increases spawn frequency or object speed according to defined thresholds.
- Add separate coin and hazard object classes or factories.
- Add a `GameStateManager` for playing, paused, and game-over transitions.
- Add health or lives and display the current value in the HUD.
- Add a high-score service using Phaser Registry or local storage.
- Add restart logic that resets score, timer, health, difficulty, and active objects.
- Add tests or repeatable validation checks for the game rules.

### Failure conditions and constraints

The following behaviors are considered failures:

- The game must load without a blank screen or uncaught startup error.
- Clicking one coin must not award points more than once.
- Clicking a hazard must apply its penalty only once.
- The timer must stop in the paused and game-over states.
- Objects must not continue affecting the player after game over.
- Restart must reset all round-specific values.
- The high score must not decrease when a lower score is earned.
- Invalid or missing assets must not prevent the application from displaying a usable error or safe state.
- Difficulty must increase according to defined rules rather than changing unpredictably.
- Scene classes must not contain every scoring, timing, difficulty, and storage rule.
- AI-generated changes must be reviewed and tested by the programmer before acceptance.

### Priorities

**Priority 1 — required core behavior**

- Working Phaser example foundation
- Main menu, gameplay, and game-over scenes
- Coin collection and scoring
- Hazard interaction
- Timer and health/lives
- Restart behavior
- Clear class responsibilities

**Priority 2 — required quality improvements**

- Difficulty progression
- High-score tracking
- Pause behavior
- Unit or rule-level tests
- README setup instructions
- Screenshots or GIF evidence

**Priority 3 — optional improvements**

- Multiple coin values
- Temporary bonus objects
- Sound effects
- Difficulty selection menu
- Additional visual theme or animations

Optional features will not be implemented until all Priority 1 and Priority 2 features work correctly.

## 3. Object-oriented architecture

### Main classes and modules

| Class/module | Single responsibility | Example operations |
|---|---|---|
| `Coin` | Represents a collectible coin and its point value | `collect()`, `getValue()`, `isCollected()` |
| `Hazard` | Represents an object that penalizes the player | `activate()`, `getDamage()`, `isTriggered()` |
| `ObjectFactory` | Creates coins and hazards using the current configuration | `createCoin()`, `createHazard()` |
| `ScoreManager` | Calculates and stores the current score | `addPoints()`, `getScore()`, `reset()` |
| `TimerManager` | Owns countdown behavior and timeout notification | `start()`, `pause()`, `resume()`, `reset()` |
| `DifficultyManager` | Calculates speed and spawn changes | `updateDifficulty()`, `getSpawnRate()`, `getObjectSpeed()` |
| `HealthManager` | Tracks lives or health and determines whether the player is defeated | `takeDamage()`, `isDefeated()`, `reset()` |
| `HighScoreService` | Reads and updates the persistent high score | `loadHighScore()`, `saveHighScore()`, `isNewRecord()` |
| `GameStateManager` | Controls transitions between gameplay states | `start()`, `pause()`, `resume()`, `endGame()` |
| `HUD` | Displays score, timer, health, and difficulty | `updateScore()`, `updateTimer()`, `showGameOver()` |
| `ClickerGame` | Connects Phaser events and game objects to the services | `create()`, `update()`, `handleCoinClick()` |
| `MainMenu` | Displays instructions and starts a round | `create()`, `startGame()` |
| `GameOver` | Displays results and restarts the game | `create()`, `restartGame()` |

### SRP application

Each class should have one primary reason to change:

- Changing the scoring formula should affect `ScoreManager`, not `ClickerGame` and `HUD` separately.
- Changing the timer length should affect `TimerManager`, not the coin class.
- Changing the appearance of the HUD should affect `HUD`, not the high-score rules.
- Changing the difficulty thresholds should affect `DifficultyManager`, not the scene-transition logic.
- Changing how high scores are stored should affect `HighScoreService`, not the gameplay scene.

`ClickerGame` will coordinate Phaser objects and services, but it will not independently own all game rules.

### ISP application

The design will use small contracts rather than one large interface. For example:

- The HUD needs read-only score and timer information.
- A coin needs a collection operation and a point value.
- A high-score consumer needs to read a score and determine whether it is a record.
- A difficulty consumer needs spawn-rate and speed information, not high-score or storage operations.

This prevents classes from depending on methods they do not use and makes individual services easier to test with simple substitutes.

### Inheritance and composition

Composition will be preferred for most of the design. `ClickerGame` will compose the score, timer, difficulty, health, high-score, and state managers.

Inheritance may be used for Phaser Scenes because each scene extends `Phaser.Scene`. If specialized falling objects share meaningful common behavior, a base `FallingObject` class may be used with `Coin` and `Hazard` subclasses. Inheritance will not be added solely to increase the number of classes.

### UML class diagram

```mermaid
classDiagram
    class ClickerGame {
      +create()
      +update()
      +handleCoinClick()
    }
    class Coin {
      +collect()
      +getValue()
    }
    class Hazard {
      +activate()
      +getDamage()
    }
    class ScoreManager {
      +addPoints()
      +getScore()
      +reset()
    }
    class TimerManager {
      +start()
      +pause()
      +reset()
    }
    class DifficultyManager {
      +updateDifficulty()
      +getSpawnRate()
      +getObjectSpeed()
    }
    class HealthManager {
      +takeDamage()
      +isDefeated()
    }
    class HighScoreService {
      +loadHighScore()
      +saveHighScore()
    }
    class HUD {
      +updateScore()
      +updateTimer()
      +showGameOver()
    }

    ClickerGame --> Coin : creates and observes
    ClickerGame --> Hazard : creates and observes
    ClickerGame --> ScoreManager : awards points
    ClickerGame --> TimerManager : observes
    ClickerGame --> DifficultyManager : updates
    ClickerGame --> HealthManager : applies damage
    ClickerGame --> HighScoreService : saves result
    HUD --> ScoreManager : reads
    HUD --> TimerManager : reads
    HUD --> HealthManager : reads
```

### Use-case diagram

```mermaid
flowchart TD
    Player((Player))
    Start[Start a round]
    Collect[Collect coins]
    Avoid[Avoid hazards]
    Pause[Pause or resume]
    View[View score and high score]
    Restart[Restart after game over]
    Player --> Start
    Player --> Collect
    Player --> Avoid
    Player --> Pause
    Player --> View
    Player --> Restart
```

## 4. Programmer-in-the-loop agent pipeline

I will act as the computer architect and final decision-maker. Each agent will receive this document, the current repository state, and a narrowly scoped task.

### Agent 1 — Developer

**Responsibility:** Implement one approved feature or class according to the architecture.

**Required behavior:**

- Inspect the official example and current code before editing.
- Explain which files will change.
- Preserve working Phaser scene behavior unless the task requires a change.
- Keep game rules in focused managers or domain objects.
- Add or update tests or validation steps.
- Report assumptions and known limitations.

**Output:** Code changes, tests, and a short implementation summary.

### Agent 2 — Evaluator/Architect

**Responsibility:** Check whether the Developer's changes satisfy the design document and OOP principles.

**Evaluation checklist:**

- Does every changed class have a focused responsibility?
- Is the gameplay scene becoming a god object?
- Are interfaces or contracts small enough for their consumers?
- Are Phaser-specific details separated from score, timer, health, and difficulty rules?
- Does the change preserve the official example's working behavior?
- Are failure conditions handled?
- Are tests or validation steps sufficient?

**Output:** Pass/fail review with specific findings and bounded correction tasks.

### Agent 3 — Tester

**Responsibility:** Run the application and verify its behavior as a player and developer.

**Testing responsibilities:**

- Start the development server and verify the game loads.
- Test coin collection, hazard penalties, score updates, timer behavior, and game over.
- Test pause and restart behavior.
- Test high-score persistence.
- Check the browser console for errors.
- Capture screenshots or GIFs for important milestones.

**Output:** Test report containing the test name, expected result, actual result, pass/fail status, and evidence filename.

### Optional Agent 4 — Documentation Reviewer

This agent may review the README, development document, UML diagrams, screenshots, setup instructions, and final GitHub folder before submission.

### Agent workflow

```mermaid
flowchart LR
    A[Human architect] --> B[Developer agent]
    B --> C[Evaluator agent]
    C -->|Approved| D[Tester agent]
    C -->|Changes needed| B
    D -->|Failure| B
    D -->|Pass| E[Human accepts milestone]
```

The application is not considered complete merely because it runs. I will inspect the diff, compare the behavior with this document, run the tests, and decide whether each milestone is accepted.

## 5. Methods of execution and validation

### Development workflow

1. Create `Agentic-Programming` inside the `Object-Oriented-Programming` repository.
2. Create a lab-specific folder such as `Lab-AI-Agents-Coin-Clicker`.
3. Copy or recreate the official Coin Clicker example as the starting project and document its source link.
4. Add this development document and a README.
5. Ask the Developer agent to implement only the first milestone.
6. Ask the Evaluator agent to review the changes.
7. Ask the Tester agent to run the application and validation checks.
8. Personally inspect the result and accept or reject the milestone.
9. Commit and push each meaningful milestone to GitHub.
10. Place screenshots, GIFs, or video in an `images`, `gifs`, or `video` folder.

### Milestones

| Milestone | Completion criteria | Evidence |
|---|---|---|
| 1. Baseline | Official Coin Clicker example loads and runs locally | Startup screenshot and commit |
| 2. Class separation | Score, timer, health, and difficulty responsibilities are separated | Evaluator report |
| 3. Gameplay rules | Coins, hazards, scoring, and penalties work correctly | Gameplay screenshot or GIF |
| 4. State handling | Pause, game over, high score, and restart work correctly | Test report |
| 5. OOP review | SRP and ISP decisions are documented and reviewed | UML and evaluator report |
| 6. Final package | README, development document, tests, media, and GitHub link are complete | Final demo |

### Validation test matrix

| Test | Expected result |
|---|---|
| Load the game | Main menu appears without browser-console errors |
| Start a round | Gameplay scene begins and HUD displays score, timer, and health |
| Collect one coin | Coin disappears and score increases exactly once |
| Click the same coin again | No additional points are awarded |
| Trigger one hazard | Health decreases exactly once |
| Lose all health | Game-over scene appears and gameplay effects stop |
| Let the timer expire | Game-over behavior occurs and the timer stops |
| Pause the game | Falling objects and timer stop while paused |
| Resume the game | Falling objects and timer continue correctly |
| Advance active play time | Difficulty changes only at documented time thresholds |
| Earn a new high score | High score is updated and displayed |
| Earn a lower score | Existing high score is preserved |
| Restart the game | Score, timer, health, difficulty, and active objects reset |
| Refresh or reload | The application returns safely to its initial state |

### Acceptance criteria

The project is ready for submission when:

- The official Coin Clicker foundation runs successfully.
- The required enhancements work from start to game over and restart.
- The application satisfies all failure constraints in this document.
- At least three agents have produced separate implementation, evaluation, and testing artifacts.
- The repository contains source code, README instructions, UML diagrams, tests or validation records, and media evidence.
- The GitHub history shows multiple meaningful commits and document refinements.
- I can explain how SRP and ISP influenced the final architecture.

### Implemented game and validation evidence

The current game keeps the official Boot, Preloader, MainMenu, ClickerGame, and GameOver scene structure. It adds focused, framework-independent rules in `src/rules/`: `Coin`, `Hazard`, `ScoreManager`, `TimerManager`, `DifficultyManager`, `HealthManager`, and `GameStateManager`. `ObjectFactory` creates Phaser objects, `HUD` displays round data, and `RoundHistory` stores completed scores and the persistent high score. `ClickerGame` coordinates these components. This is the implemented SRP boundary: scoring, time, health, difficulty, and storage rules each live outside the scene. Consumers use small operations such as `collect()`, `takeDamage()`, `tick()`, `updateDifficulty()`, and `record()`, applying ISP without a large common interface.

The round lasts 10 seconds of active play and starts with three lives. Clicking a coin adds one point once. Clicking a red hazard removes one life once. Escape pauses or resumes the timer and physics. The round ends when time expires or lives reach zero; clicking the game-over screen starts a fresh round. Difficulty is deterministic: level 1 lasts from 0 to under 4 seconds, level 2 from 4 to under 7 seconds, and level 3 begins at 7 seconds. Coin spawn intervals are 900, 650, and 450 milliseconds; hazard intervals are 2300, 1700, and 1200 milliseconds; new-object speed multipliers are 1, 1.3, and 1.6. The HUD displays score, time, lives, and level.

Completed rounds are saved in this browser's local storage, up to 20 recent entries. The high score remains even when an older entry falls off the list. A blocked or invalid local store falls back to in-memory play. Missing example textures use simple shape or text fallbacks so the game remains usable.

![Coin Clicker baseline main menu](images/baseline-startup.png)

![Coin Clicker gameplay showing coins, hazards, lives, timer, and level](images/gameplay.png)

![Game-over screen with saved round history](images/game-over.png)

The [agent run ledger](logs/agent-runs.csv) and separate [Developer](logs/developer/), [Evaluator](logs/evaluator/), and [Tester](logs/tester/) reports record actual invocations and their results. `npm.cmd test` runs the rule-level checks, and `npm.cmd run build` checks the production bundle. The latest [Tester report](logs/tester/603eab40-a66e-4aa9-8ca0-3ea8af7a453f.md) records eight passing rule tests, a passing production build, and direct browser evidence for startup, the timed GameOver transition, a fresh replay, and history after reload. Subsequent human browser validation confirmed coin and hazard clicks, Escape pause/resume, zero-health defeat, and high-score persistence. Missing-asset fallback remains untested. The human player previously confirmed completed-round history. The human programmer chose to preserve the working application and proceed with documentation and submission; GitHub publication remains unverified.

| Milestone | Current evidence |
|---|---|
| 1. Baseline | Original scene structure, local source/assets, and startup screenshot |
| 2. Class separation | Rule managers and object models under `src/rules/`; Evaluator report |
| 3. Gameplay rules | Coin and hazard models, HUD, rule tests, gameplay screenshot; pointer behavior confirmed by human testing |
| 4. State handling | Pause/restart code and rule tests; browser evidence for timeout, replay reset, and saved history; Escape and zero-health browser checks passed in an external browser |
| 5. OOP review | SRP/ISP explanation above, UML diagram, and Evaluator report |
| 6. Final package | README, development document, test reports, and screenshots are present; human gameplay validation completed with one untested edge case; GitHub publication remains pending verification |

### Final human validation — December 10, 2026

The human programmer manually tested the enhanced local game in an external browser. Seven checks passed, none failed in the external browser, and one optional edge case was not tested. Pause/resume did not work in the VS Code preview but passed in the external browser. Missing-asset fallback was not deliberately tested to avoid disrupting the working application. See the [human validation report](logs/human-validation.md) for details.

![Enhanced gameplay during human validation](images/human-gameplay.png)

![Browser console during human validation](images/console-validation.png)

GitHub publication was completed on December 10, 2026. Development milestones are documented through the agent run ledger and individual agent reports. Incremental GitHub commits were not maintained throughout development. The December 4 in-class progress demonstration was completed. Copy replacement text

## 6. MCP and OOP relationship

MCP can be related to OOP through clearly defined boundaries. An object exposes a limited public interface while hiding its internal implementation. Similarly, MCP allows an AI application to interact with tools, resources, and prompts through defined contracts.

In this project, the development document acts as shared interface documentation for the agents:

- The Developer agent implements a bounded feature.
- The Evaluator agent uses the document as a design specification.
- The Tester agent uses the expected behaviors as a validation contract.

Each agent has a focused responsibility, just as each class should have a focused responsibility. This separation makes the workflow easier to understand, test, replace, and improve.

## 7. Scope limits

The required version will not add online multiplayer, user accounts, a backend server, or a completely new game engine. The project will remain a local browser game based on the official Phaser Coin Clicker example.

Visual redesigns and optional features will be considered only after the required gameplay, class separation, agent pipeline, and validation evidence are complete.

