# Six Stars – Christmas quiz for two teams

## Starting the game
1. Keep `index.html` and `questions.js` together in this folder.
2. Double-click `index.html`. It opens in Edge, Chrome or Firefox and needs no internet connection. Without internet, the page uses fallback fonts, so it looks a little different.
3. Connect the laptop to the projector or TV, then press **F** or click **Full screen**.
4. Under **Settings**, enter the team names, choose the game length and pick the six categories to play with.
5. Click **Random starting team** to draw which team begins. The button is shown until the first roll of a game.

The game saves itself after every click. If the browser is closed or the laptop restarts, open `index.html` again in the same browser to continue where you stopped. **New game** clears the progress.

## Rules
- Teams take turns. The team whose turn it is clicks **Roll the die**. The die picks one of the six categories, numbered 1–6 on the wheel.
- The question appears on screen and the team answers aloud. The host clicks **Show answer**, then **Correct** or **Wrong**.
- Each correct answer fills one dot under that category's star. When all the dots are filled (2 by default), the team earns the star.
- If a team rolls a category whose star it already has, it chooses a category it still needs by clicking it on the wheel.
- The first team to collect all six stars must answer one **final question**, in a category chosen by the other team. If the answer is correct, that team wins. If it's wrong, play continues and the team tries again on its next turn.

## Settings
| Setting | Effect |
|---|---|
| Correct answers needed per star | 1 = about 20 minutes, 2 = about 45 minutes (default), 3 = a long game |
| A correct answer earns another turn | Off by default, so the turn always passes after each question. Turn it on for board-game rules: keep playing until you answer wrong. |
| Time limit per question | Off by default. Choose 30 seconds to 2 minutes to show a countdown under each question. When it runs out, the card says “Time’s up!” and a short beep plays (unless you untick the sound). The host still clicks **Show answer** as usual. |
| Categories | Tick exactly six of the 12 categories. The number after each name is how many questions it has. Untick one before ticking another, or click **Pick 6 at random** to let the game choose (click again for a different set). Changing the categories during a game starts a new game; **Undo** brings the old one back. |

The 12 categories, with 15 questions each: Christmas, Geography, Science & Nature, Computer Science, Arts & Entertainment, Food & Drink, Sci-Fi & Fantasy, Abbreviations, LLMs & AI, Fun Facts, Pop Culture and Events in 2026. A new game starts with the first six.

## Host controls
- **Undo** (or the **U** key) reverses the last step, for example a misclick on Correct or Wrong.
- **Skip this question** draws a new question from the same category, for example if the question is unclear or the team has heard it before.
- With a time limit, click the countdown (or press **P**) to pause it, for example if the team needs the question read again. Click it again to continue.
- Keyboard shortcuts: **R** rolls the die, **S** shows the answer, **C** marks it correct, **W** marks it wrong, **P** pauses the countdown, **F** toggles full screen.

## Changing the questions
Open `questions.js` in a text editor such as Notepad. Each question is one line:

```js
{ q: "Which nut is marzipan made from?", a: "Almonds", note: "Optional extra line under the answer." },
```

- Leave the quotes and the comma at the end of each line in place. A missing quote or comma stops the game from loading, and the page then shows an error message.
- There must be at least six categories, each with a different name. You can add categories, rename them and change their colours. Renaming a category that is in play makes the game fall back to the first six categories, so choose them again in **Settings**.
- Questions are drawn at random from the ones not yet used in the game. Ten per category is enough for the default game. Add more for a longer game, or if you play more than once.
- Save the file and reload the page. A game already in progress keeps track of which questions were used, so after big changes, start a **New game**.
