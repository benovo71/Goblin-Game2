import './styles.css';
import goblinImage from './img/goblin.png';

// 🎯 Конфигурация игры — все "магические" значения вынесены сюда
const CONFIG = {
  GRID_SIZE: 4,           // Размер сетки: 4x4
  MOVE_INTERVAL_MS: 1000, // Интервал перемещения гоблина (мс)
  CELL_SIZE_PX: 100,      // Размер ячейки в пикселях (для возможного использования в JS)
};

// Вычисляемые константы
const CELLS_COUNT = CONFIG.GRID_SIZE * CONFIG.GRID_SIZE;

class Game {
  constructor(config = {}) {
    // Позволяем переопределять конфиг для тестов
    this.config = { ...CONFIG, ...config };
    
    this.board = document.getElementById('game-board');
    this.cells = [];
    this.currentPosition = null;
    this.goblin = null;
    this.intervalId = null;
    
    this.init();
  }

  init() {
    this.createBoard();
    this.createGoblin();
    this.moveGoblin(); // Первая позиция при загрузке
    this.startGame();
  }

  createBoard() {
    // Создаем игровое поле GRID_SIZE x GRID_SIZE
    for (let i = 0; i < CELLS_COUNT; i++) {
      const cell = document.createElement('div');
      cell.classList.add('cell');
      cell.dataset.index = i;
      this.board.appendChild(cell);
      this.cells.push(cell);
    }
  }

  createGoblin() {
    // Создаем изображение гоблина
    this.goblin = document.createElement('img');
    this.goblin.src = goblinImage;
    this.goblin.alt = 'Goblin';
    this.goblin.classList.add('goblin');
  }

  getRandomPosition() {
    // Возвращает случайный индекс от 0 до CELLS_COUNT - 1
    return Math.floor(Math.random() * CELLS_COUNT);
  }

  moveGoblin() {
    // Получаем новую позицию, отличную от текущей
    let newPosition;
    do {
      newPosition = this.getRandomPosition();
    } while (newPosition === this.currentPosition);

    // 🔄 Перемещаем гоблина: appendChild автоматически "забирает" узел у старого родителя
    // Использовать removeChild НЕ нужно — это ключевое требование задания
    this.cells[newPosition].appendChild(this.goblin);
    
    this.currentPosition = newPosition;
  }

  startGame() {
    // Запускаем цикл перемещения
    this.intervalId = setInterval(() => {
      this.moveGoblin();
    }, this.config.MOVE_INTERVAL_MS);
  }

  stopGame() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  // 🧪 Методы для тестирования
  getCurrentPosition() {
    return this.currentPosition;
  }

  getCellsCount() {
    return CELLS_COUNT;
  }
}

// 🚀 Запуск после загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
  new Game();
});

// 📦 Экспорт для тестов
export { Game, CONFIG, CELLS_COUNT };