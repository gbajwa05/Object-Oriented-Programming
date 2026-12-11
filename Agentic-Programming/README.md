# Coin Clicker lab

This project began with the [official Phaser Coin Clicker example](https://phaser.io/oss/examples/v4.1.0/games/coin%20clicker/view/coin-clicker) and Phaser **4.1.0**. The [development plan](Development_Doc_Coin_Clicker.md) tracks the project milestones.

## Play

Click the menu to begin a 10-second round. Click falling coins for one point each. Avoid clicking red hazards: each clicked hazard costs one of your three lives. The round ends when time runs out or lives reach zero. Press **Escape** to pause or resume; falling objects and the countdown stop while paused. Click the game-over screen to start a fresh round with score, lives, timer, and difficulty reset.

Difficulty increases at **4 seconds** and **7 seconds** of active play. Coin spawn intervals change from 900 to 650 to 450 ms, hazard intervals from 2300 to 1700 to 1200 ms, and newly spawned objects move at 1x, 1.3x, then 1.6x speed. Paused time does not count toward these thresholds.

Each completed round automatically saves its score and completion time in this browser's local storage. The game-over screen shows the five most recent rounds, and the menu shows the three most recent scores. The high score also survives a refresh. Up to 20 recent rounds are kept; older rounds drop off the list without lowering the high score. If browser storage is disabled, the game still runs and keeps history only until the page closes. History is local to this browser and is cleared if you clear its site data.

## Run on Windows

Install [Node.js](https://nodejs.org/) (Node 20.19+ or 22.12+), then open PowerShell in this folder:

```powershell
npm.cmd install
npm.cmd run dev
```

Open the local URL printed by Vite, normally `http://127.0.0.1:5173/`. Press Ctrl+C to stop the server. Use `npm.cmd` because some Windows PowerShell installations block the `npm.ps1` shim.

## Checks

```powershell
npm.cmd run build
npm.cmd test
```

The production build is written to `dist/`. The app uses local files in `public/assets/games/coin-clicker/`, so the game does not need the Phaser asset CDN at runtime.

## Output and agent evidence

![Coin Clicker main menu](images/baseline-startup.png)

![Coin Clicker gameplay with coins, hazards, timer, lives, and difficulty](images/gameplay.png)

![Game-over screen with completed-round history](images/game-over.png)

The [development document](Development_Doc_Coin_Clicker.md) describes the game design, SRP/ISP decisions, validation matrix, and MCP connection. The [agent run ledger](logs/agent-runs.csv) links the Developer, Evaluator, and Tester reports. A completed round is saved automatically; play through a round and refresh the page to inspect its history in this browser.

## Final human validation — December 10, 2026

The human programmer manually tested the enhanced local game in an external browser. Seven checks passed, none failed in the external browser, and one optional edge case was not tested. Pause/resume did not work in the VS Code preview but passed in the external browser. Missing-asset fallback was not deliberately tested to avoid disrupting the working application. See the [human validation report](logs/human-validation.md) for details.

![Enhanced gameplay during human validation](images/human-gameplay.png)

![Browser console during human validation](images/console-validation.png)

GitHub publication was completed on December 10, 2026. Development milestones are documented through the agent run ledger and individual agent reports. Incremental GitHub commits were not maintained throughout development. The December 4 in-class progress demonstration was completed.

## Source and licenses

The six scene/source files in `src/` come from the [Phaser examples repository](https://github.com/phaserjs/examples/tree/master/public/src/games/coin%20clicker). The five assets are copies of the files loaded by that example from `https://cdn.phaserfiles.com/v385/assets/games/coin-clicker/`. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) before redistributing or reusing them.

The original Boot, Preloader, MainMenu, ClickerGame, and GameOver scenes remain. Focused rule managers and target objects support the gameplay described above. Browser checks and their limits are recorded in the [latest Tester report](logs/tester/603eab40-a66e-4aa9-8ca0-3ea8af7a453f.md).
