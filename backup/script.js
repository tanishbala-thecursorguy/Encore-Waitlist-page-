// Countdown Timer Logic
class CountdownTimer {
    constructor() {
        // Start with initial time: 150 days, 44 hours, 31 minutes
        this.totalSeconds = (150 * 24 * 60 * 60) + (44 * 60 * 60) + (31 * 60);
        this.intervalId = null;
        this.initializeTimer();
    }

    initializeTimer() {
        // Load saved time from localStorage if available
        const savedTime = localStorage.getItem('encore_countdown');
        if (savedTime) {
            const savedTimestamp = parseInt(savedTime);
            const now = Math.floor(Date.now() / 1000);
            const elapsed = now - savedTimestamp;
            this.totalSeconds = Math.max(0, this.totalSeconds - elapsed);
        } else {
            // Save initial timestamp
            localStorage.setItem('encore_countdown', Math.floor(Date.now() / 1000).toString());
        }

        this.updateDisplay();
        this.start();
    }

    start() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
        }

        this.intervalId = setInterval(() => {
            if (this.totalSeconds > 0) {
                this.totalSeconds--;
                this.updateDisplay();
                // Save current state
                localStorage.setItem('encore_countdown', Math.floor(Date.now() / 1000).toString());
            } else {
                this.stop();
            }
        }, 1000);
    }

    stop() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }

    subtractMinute() {
        // Subtract exactly 1 minute (60 seconds)
        this.totalSeconds = Math.max(0, this.totalSeconds - 60);
        this.updateDisplay();
        // Save updated state
        localStorage.setItem('encore_countdown', Math.floor(Date.now() / 1000).toString());
    }

    updateDisplay() {
        const days = Math.floor(this.totalSeconds / (24 * 60 * 60));
        const hours = Math.floor((this.totalSeconds % (24 * 60 * 60)) / (60 * 60));
        const minutes = Math.floor((this.totalSeconds % (60 * 60)) / 60);

        document.getElementById('days').textContent = String(days).padStart(3, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    }

    getTimeString() {
        const days = Math.floor(this.totalSeconds / (24 * 60 * 60));
        const hours = Math.floor((this.totalSeconds % (24 * 60 * 60)) / (60 * 60));
        const minutes = Math.floor((this.totalSeconds % (60 * 60)) / 60);
        return `${days} : ${hours} : ${minutes}`;
    }
}

// Initialize timer
const timer = new CountdownTimer();

// Email Form Handler
const waitlistForm = document.getElementById('waitlist-form');
const emailInput = document.getElementById('email-input');

waitlistForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    
    if (!email || !isValidEmail(email)) {
        showMessage('Bitte gib eine gültige E-Mail-Adresse ein.', 'error');
        return;
    }

    try {
        // Here you would typically send the email to your backend
        // For now, we'll simulate the API call
        await submitEmail(email);
        
        // Subtract 1 minute from countdown
        timer.subtractMinute();
        
        // Show success message
        showMessage('Erfolgreich angemeldet! Der Countdown wurde um 1 Minute reduziert.', 'success');
        
        // Clear input
        emailInput.value = '';
        
    } catch (error) {
        console.error('Error submitting email:', error);
        showMessage('Fehler beim Anmelden. Bitte versuche es erneut.', 'error');
    }
});

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Submit email to backend (replace with your actual API endpoint)
async function submitEmail(email) {
    // TODO: Replace with your actual backend endpoint
    // Example:
    // const response = await fetch('/api/waitlist', {
    //     method: 'POST',
    //     headers: {
    //         'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify({ email }),
    // });
    // if (!response.ok) {
    //     throw new Error('Failed to submit email');
    // }
    
    // Simulate API call for now
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log('Email submitted:', email);
            // Store in localStorage as backup
            const existingEmails = JSON.parse(localStorage.getItem('encore_waitlist_emails') || '[]');
            existingEmails.push({ email, timestamp: Date.now() });
            localStorage.setItem('encore_waitlist_emails', JSON.stringify(existingEmails));
            resolve();
        }, 500);
    });
}

// Show message to user
function showMessage(message, type = 'success') {
    // Remove existing message if any
    const existingMessage = document.querySelector('.message');
    if (existingMessage) {
        existingMessage.remove();
    }

    const messageEl = document.createElement('div');
    messageEl.className = `message message-${type}`;
    messageEl.textContent = message;
    messageEl.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background-color: ${type === 'success' ? '#7B2CBF' : '#ff4444'};
        color: white;
        padding: 12px 24px;
        border-radius: 25px;
        font-size: 0.9rem;
        z-index: 1000;
        animation: slideDown 0.3s ease;
    `;

    document.body.appendChild(messageEl);

    // Remove message after 3 seconds
    setTimeout(() => {
        messageEl.style.animation = 'slideUp 0.3s ease';
        setTimeout(() => {
            messageEl.remove();
        }, 300);
    }, 3000);
}

// Add CSS animations for messages
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
    
    @keyframes slideUp {
        from {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        to {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
    }
`;
document.head.appendChild(style);

