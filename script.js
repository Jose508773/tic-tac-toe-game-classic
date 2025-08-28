// Tic Tac Toe Game Logic
class TicTacToe {
    constructor() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.scores = { X: 0, O: 0 };
        this.winningConditions = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6] // Diagonals
        ];
        
        this.initializeGame();
    }

    initializeGame() {
        this.cells = document.querySelectorAll('.cell');
        this.gameStatus = document.getElementById('gameStatus');
        this.resetBtn = document.getElementById('resetBtn');
        this.clearScoreBtn = document.getElementById('clearScoreBtn');
        this.scoreX = document.getElementById('scoreX');
        this.scoreO = document.getElementById('scoreO');

        this.addEventListeners();
        this.updateDisplay();
    }

    addEventListeners() {
        this.cells.forEach((cell, index) => {
            cell.addEventListener('click', () => this.handleCellClick(index));
            cell.addEventListener('mouseenter', () => this.handleCellHover(index));
            cell.addEventListener('mouseleave', () => this.handleCellLeave(index));
        });

        this.resetBtn.addEventListener('click', () => this.resetGame());
        this.clearScoreBtn.addEventListener('click', () => this.clearScore());
    }

    handleCellClick(index) {
        if (this.board[index] !== '' || !this.gameActive) {
            return;
        }

        this.makeMove(index);
    }

    handleCellHover(index) {
        if (this.board[index] === '' && this.gameActive) {
            this.cells[index].style.opacity = '0.7';
            this.cells[index].textContent = this.currentPlayer;
            this.cells[index].classList.add(this.currentPlayer.toLowerCase());
        }
    }

    handleCellLeave(index) {
        if (this.board[index] === '') {
            this.cells[index].style.opacity = '1';
            this.cells[index].textContent = '';
            this.cells[index].classList.remove('x', 'o');
        }
    }

    makeMove(index) {
        // Place the move
        this.board[index] = this.currentPlayer;
        this.cells[index].textContent = this.currentPlayer;
        this.cells[index].classList.add(this.currentPlayer.toLowerCase());
        this.cells[index].classList.add('new-move');
        this.cells[index].style.opacity = '1';

        // Remove animation class after animation completes
        setTimeout(() => {
            this.cells[index].classList.remove('new-move');
        }, 500);

        // Check for win or draw
        const winningCombination = this.checkWin();
        if (winningCombination) {
            this.handleWin(winningCombination);
        } else if (this.checkDraw()) {
            this.handleDraw();
        } else {
            this.switchPlayer();
        }
    }

    checkWin() {
        for (let combination of this.winningConditions) {
            const [a, b, c] = combination;
            if (this.board[a] && 
                this.board[a] === this.board[b] && 
                this.board[a] === this.board[c]) {
                return combination;
            }
        }
        return null;
    }

    checkDraw() {
        return this.board.every(cell => cell !== '');
    }

    handleWin(winningCombination) {
        this.gameActive = false;
        this.scores[this.currentPlayer]++;
        
        // Highlight winning cells
        winningCombination.forEach(index => {
            this.cells[index].classList.add('winning');
        });

        // Update status and scores
        this.gameStatus.textContent = `Player ${this.currentPlayer} Wins! 🎉`;
        this.gameStatus.style.background = 'linear-gradient(135deg, #ffffff, #f0f0f0)';
        this.gameStatus.style.color = '#000';
        this.updateScoreDisplay();

        // Add celebration effect
        this.celebrateWin();
    }

    handleDraw() {
        this.gameActive = false;
        this.gameStatus.textContent = "It's a Draw! 🤝";
        this.gameStatus.style.background = 'linear-gradient(135deg, #ffffff, #e0e0e0)';
        this.gameStatus.style.color = '#000';
    }

    switchPlayer() {
        this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
        this.updateDisplay();
    }

    updateDisplay() {
        if (this.gameActive) {
            this.gameStatus.textContent = `Player ${this.currentPlayer}'s Turn`;
            this.gameStatus.style.background = 'rgba(255, 255, 255, 0.1)';
            this.gameStatus.style.color = '#ffffff';
        }
    }

    updateScoreDisplay() {
        this.scoreX.textContent = this.scores.X;
        this.scoreO.textContent = this.scores.O;
        
        // Add pulse animation to updated score
        const scoreElement = this.currentPlayer === 'X' ? this.scoreX : this.scoreO;
        scoreElement.style.animation = 'none';
        setTimeout(() => {
            scoreElement.style.animation = 'winPulse 0.5s ease-in-out 3';
        }, 10);
    }

    celebrateWin() {
        // Create confetti effect
        this.createConfetti();
        
        // Add screen shake effect
        document.body.style.animation = 'shake 0.5s ease-in-out 2';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 1000);
    }

    createConfetti() {
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];
        const confettiCount = 50;

        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '1000';
            confetti.style.animation = `confettiFall ${Math.random() * 2 + 2}s linear forwards`;

            document.body.appendChild(confetti);

            // Remove confetti after animation
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 4000);
        }
    }

    resetGame() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;

        // Reset cells
        this.cells.forEach(cell => {
            cell.textContent = '';
            cell.classList.remove('x', 'o', 'winning', 'new-move');
            cell.style.opacity = '1';
        });

        // Reset status
        this.updateDisplay();

        // Add reset animation
        this.cells.forEach((cell, index) => {
            setTimeout(() => {
                cell.style.animation = 'fadeInUp 0.3s ease-out';
                setTimeout(() => {
                    cell.style.animation = '';
                }, 300);
            }, index * 50);
        });
    }

    clearScore() {
        this.scores = { X: 0, O: 0 };
        this.updateScoreDisplay();
        
        // Add clear animation
        [this.scoreX, this.scoreO].forEach(scoreElement => {
            scoreElement.style.animation = 'fadeInUp 0.5s ease-out';
            setTimeout(() => {
                scoreElement.style.animation = '';
            }, 500);
        });
    }
}

// Add additional CSS animations via JavaScript
const additionalStyles = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }

    @keyframes confettiFall {
        0% {
            transform: translateY(-10px) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }

    @keyframes winPulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.2); }
        100% { transform: scale(1); }
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
});

// Add keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key >= '1' && e.key <= '9') {
        const index = parseInt(e.key) - 1;
        const cell = document.querySelector(`[data-index="${index}"]`);
        if (cell) {
            cell.click();
        }
    } else if (e.key === 'r' || e.key === 'R') {
        document.getElementById('resetBtn').click();
    } else if (e.key === 'c' || e.key === 'C') {
        document.getElementById('clearScoreBtn').click();
    }
});

// Add touch support for mobile devices
let touchStartTime = 0;

document.addEventListener('touchstart', (e) => {
    touchStartTime = Date.now();
});

document.addEventListener('touchend', (e) => {
    const touchEndTime = Date.now();
    const touchDuration = touchEndTime - touchStartTime;
    
    // Prevent accidental touches (too quick)
    if (touchDuration < 50) {
        e.preventDefault();
    }
});

// Prevent zoom on double tap for mobile
let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        e.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Add visual feedback for button presses
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('touchstart', () => {
        button.style.transform = 'scale(0.95)';
    });
    
    button.addEventListener('touchend', () => {
        setTimeout(() => {
            button.style.transform = '';
        }, 100);
    });
});

console.log('🎮 Tic Tac Toe Game Loaded Successfully!');
console.log('📱 Keyboard shortcuts: 1-9 (cells), R (reset), C (clear score)');
console.log('✨ Features: Responsive design, animations, touch support, confetti effects!');

