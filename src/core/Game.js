import Phaser from 'phaser';
import gameConfig from '../config/gameConfig.js';

export function createGame() {
  return new Phaser.Game(gameConfig);
}
