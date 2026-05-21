// ============================================
// Game Timer Variables
// ============================================
var gameTimerDuration = 30; // Default timer duration in seconds

// Timer variables
var gameTimer = null; // Current timer value
var gameTimerStartTime = undefined; // When the timer started (timestamp)
var gameTimerPausedElapsed = undefined; // Elapsed time when paused

// Update timer display
function updateTimerDisplay() {
	var timerDuration = gameTimerDuration;
	
	setTimeout(function() {
		var timerContainer = document.querySelector(".timer-container");
		if (timerContainer) {
			timerContainer.textContent = timerDuration;
		}
	}, 100);
}

// Initialize on page load
function initOnLoad() {
	updateTimerDisplay();
}

if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', initOnLoad);
} else {
	initOnLoad();
}

