
import { Game } from './game';
import {
  showScreen, initLoginScreen, initTutorialScreen,
  drawWaveHUD, checkOrientation
} from './ui';
import { PlayerData } from './definitions';

let game: Game | null = null;

async function main(): Promise<void> {
  checkOrientation();
  showScreen('login-screen');

  initLoginScreen((playerData: PlayerData) => {
    showScreen('tutorial-screen');
    initTutorialScreen(() => {
      startGame(playerData);
    });
  });
}

function startGame(playerData: PlayerData): void {
  if (game) {
    game.destroy();
    game = null;
  }
  showScreen('game-hud');
  game = new Game();
  game.init(playerData);
  drawWaveHUD();
}

main();
