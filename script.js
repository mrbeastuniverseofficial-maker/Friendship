// script.js - COMPLETE UPDATED CODE
class SurpriseWebsite {
    constructor() {
        this.currentScreen = 'opening';
        this.currentPage = 1;
        this.totalPages = 5;
        this.audio = document.getElementById('bgMusic');
        this.playBtn = document.getElementById('playPause');
        this.pages = document.querySelectorAll('.page');
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadPhotos();
        this.startTypewriter();
        this.initAudio();
    }

    bindEvents() {
        // Opening
        document.getElementById('openBtn').onclick = () => this.showScreen('cleanup');

        // Cleanup words
        document.querySelectorAll('.float-word').forEach(word => {
            word.onclick = () => this.removeWord(word);
        });

        // Booklet button
        document.getElementById('bookletBtn').onclick = () => {
            this.audio.play().catch(() => {});
            this.showScreen('booklet');
        };

        // Navigation
        document.getElementById('prevBtn').onclick = () => this.prevPage();
        document.getElementById('nextBtn').onclick = () => this.nextPage();
        document.getElementById('surpriseBtn').onclick = () => this.showSurprise();

        // Music control
        this.playBtn.onclick = () => this.toggleMusic();
    }

    showScreen(screen) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById(screen).classList.add('active');
        this.currentScreen = screen;

        if (screen === 'cleanup') this.startCleanup();
        if (screen === 'booklet') {
            // Reset booklet state
            this.pages.forEach(p => {
                p.classList.remove('active', 'right', 'left', 'flipping-right', 'flipping-left');
            });
            document.querySelector('.page[data-page="1"]').classList.add('right', 'active');
            this.currentPage = 1;
            this.updateNav();
        }
    }

    startCleanup() {
        let removedCount = 0;
        const totalWords = document.querySelectorAll('.float-word').length;

        const checkComplete = () => {
            removedCount++;
            if (removedCount === totalWords) {
                setTimeout(() => {
                    document.getElementById('cleanupMsg').classList.add('show');
                    document.getElementById('bookletBtn').classList.remove('hidden');
                }, 800);
            }
        };

        // Auto remove after delay if not clicked
        document.querySelectorAll('.float-word').forEach((word, i) => {
            setTimeout(() => {
                if (!word.classList.contains('removed')) {
                    this.removeWord(word, checkComplete);
                }
            }, (i + 1) * 800);
        });
    }

    removeWord(word, callback) {
        if (word.classList.contains('removed')) return;
        
        const rect = word.getBoundingClientRect();
        const direction = rect.left < window.innerWidth / 2 ? '-100vw' : '100vw';
        
        word.style.setProperty('--direction', direction);
        word.classList.add('removed');
        
        setTimeout(callback || (() => {}), 1000);
    }

    loadPhotos() {
        const gallery = document.getElementById('photoGallery');
        const captions = [
            "Bachpan ka ye handshake moment 💕",
            "Free Fire squad goals! 🔥",
            "Instagram chats jo dil se dil tak jaate hain 📱",
            "Random moments ban gaye memories ✨",
            "Tu mera lucky charm hai 🍀"
        ];

        let loaded = 0;
        const maxPhotos = 20;

        for (let i = 1; i <= maxPhotos; i++) {
            const img = new Image();
            img.onload = () => {
                const photoDiv = document.createElement('div');
                photoDiv.className = 'photo-item';
                photoDiv.innerHTML = `
                    <img src="pic${i}.jpg" alt="Memory ${i}">
                    <div class="photo-caption">${captions[(i-1) % captions.length]}</div>
                `;
                gallery.appendChild(photoDiv);
            };
            img.onerror = () => {}; 
            img.src = `pic${i}.jpg`;
        }
    }

    startTypewriter() {
        const text = `29 August 2024... Free Fire world invite mila tujhe. Group banaya, baat shuru hui. 
Phir kabhi alag nahi hue hum. Random world invite se shuru hui ye dosti, 
ab life ka hissa ban gayi. Har fight, har hasi, har late night chat... 
sab special hai kyunki tu hai saath mein. Ye dosti hamesha strong rahegi! 💪❤️`;
        
        const typewriter = document.getElementById('typewriter');
        let i = 0;
        
        const type = () => {
            if (i < text.length) {
                typewriter.textContent = text.slice(0, i + 1);
                i++;
                setTimeout(type, 50);
            }
        };
        
        const checkPage = () => {
            if (document.querySelector('.page[data-page="4"].active')) {
                setTimeout(type, 500);
            } else {
                setTimeout(checkPage, 100);
            }
        };
        checkPage();
    }

    initAudio() {
        this.audio.volume = 0.6;
        this.audio.muted = true; // For autoplay policy
    }

    toggleMusic() {
        if (this.audio.paused || this.audio.ended) {
            this.audio.muted = false;
            this.audio.play().catch(e => console.log('Autoplay prevented'));
            this.playBtn.textContent = '⏸';
            this.playBtn.classList.add('pause');
        } else {
            this.audio.pause();
            this.playBtn.textContent = '▶';
            this.playBtn.classList.remove('pause');
        }
    }

    // Enhanced Page Flip Navigation
    nextPage() {
        if (this.currentPage >= this.totalPages) return;
        
        const currentRight = document.querySelector('.page.right.active');
        const nextPage = document.querySelector(`.page[data-page="${this.currentPage + 1}"]`);
        
        // Flip current right page to left
        currentRight.classList.add('flipping-right');
        currentRight.classList.remove('active');
        
        setTimeout(() => {
            currentRight.classList.remove('right');
            currentRight.classList.add('left');
            currentRight.classList.remove('flipping-right');
            
            // Show next page
            nextPage.classList.add('right', 'active');
            
            this.currentPage++;
            this.updateNav();
        }, 750);
    }

    prevPage() {
        if (this.currentPage <= 1) return;
        
        const currentRight = document.querySelector('.page.right.active');
        const prevPage = document.querySelector(`.page[data-page="${this.currentPage - 1}"]`);
        
        // Hide current page
        currentRight.classList.add('flipping-right');
        currentRight.classList.remove('active');
        
        setTimeout(() => {
            currentRight.classList.remove('right');
            
            // Bring previous page from left to right
            prevPage.classList.remove('left');
            prevPage.classList.add('right', 'active');
            
            this.currentPage--;
            this.updateNav();
        }, 750);
    }

    updateNav() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        prevBtn.disabled = this.currentPage === 1;
        nextBtn.disabled = this.currentPage === this.totalPages;
        
        // Glow effects
        prevBtn.style.boxShadow = this.currentPage === 1 ? 'none' : '0 0 20px rgba(100, 200, 255, 0.5)';
        nextBtn.style.boxShadow = this.currentPage === this.totalPages ? 'none' : '0 0 20px rgba(255, 107, 157, 0.5)';
    }

    showSurprise() {
        this.showScreen('surprise');
        this.startFireworks();
        this.startConfetti();
    }

    startFireworks() {
        const canvas = document.getElementById('fireworksCanvas');
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const fireworks = [];
        const colors = ['#ffd700', '#ff6b9d', '#4ecdc4', '#feca57', '#ff9ff3', '#54a0ff'];

        function createFirework() {
            const fw = {
                x: Math.random() * canvas.width,
                y: canvas.height + 100,
                vy: -Math.random() * 8 - 12,
                phase: 'rise',
                sparks: []
            };
            fireworks.push(fw);
        }

        function updateFireworks() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            for (let i = fireworks.length - 1; i >= 0; i--) {
                const fw = fireworks[i];
                
                if (fw.phase === 'rise') {
                    fw.y += fw.vy;
                    ctx.fillStyle = '#fff';
                    ctx.beginPath();
                    ctx.arc(fw.x, fw.y, 3, 0, Math.PI * 2);
                    ctx.fill();
                    
                    if (fw.y < canvas.height * 0.3) {
                        fw.phase = 'explode';
                        for (let j = 0; j < 50; j++) {
                            fw.sparks.push({
                                x: fw.x, y: fw.y,
                                vx: (Math.random() - 0.5) * 10,
                                vy: (Math.random() - 0.5) * 10,
                                g: 0.02,
                                color: colors[Math.floor(Math.random() * colors.length)],
                                life: 100
                            });
                        }
                    }
                } else if (fw.phase === 'explode') {
                    let dead = 0;
                    for (let j = fw.sparks.length - 1; j >= 0; j--) {
                        const spark = fw.sparks[j];
                        spark.vx *= 0.98;
                        spark.vy += spark.g;
                        spark.x += spark.vx;
                        spark.y += spark.vy;
                        spark.life--;
                        
                        if (spark.life > 0) {
                            ctx.save();
                            ctx.globalAlpha = spark.life / 100;
                            ctx.fillStyle = spark.color;
                            ctx.beginPath();
                            ctx.arc(spark.x, spark.y, 3, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.restore();
                        } else {
                            dead++;
                        }
                    }
                    
                    if (dead === fw.sparks.length) {
                        fireworks.splice(i, 1);
                    }
                }
            }
            
            requestAnimationFrame(updateFireworks);
        }

        setInterval(createFirework, 800);
        updateFireworks();
    }

    startConfetti() {
        const canvas = document.getElementById('confettiCanvas');
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const confetti = [];
        const colors = ['#ffd700', '#ff6b9d', '#4ecdc4', '#feca57', '#ff4757', '#ffa502'];

        for (let i = 0; i < 200; i++) {
            confetti.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height - canvas.height,
                vx: (Math.random() - 0.5) * 4,
                vy: Math.random() * 3 + 2,
                rotation: Math.random() * 360,
                vrot: (Math.random() - 0.5) * 10,
                size: Math.random() * 6 + 3,
                color: colors[Math.floor(Math.random() * colors.length)]
            });
        }

        function updateConfetti() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            confetti.forEach(c => {
                c.x += c.vx;
                c.y += c.vy;
                c.vy *= 0.99;
                c.rotation += c.vrot;
                
                if (c.y > canvas.height) {
                    c.y = -20;
                    c.x = Math.random() * canvas.width;
                }
                
                ctx.save();
                ctx.translate(c.x, c.y);
                ctx.rotate(c.rotation * Math.PI / 180);
                ctx.fillStyle = c.color;
                ctx.fillRect(-c.size/2, -c.size/2, c.size, c.size * 2);
                ctx.restore();
            });
            
            requestAnimationFrame(updateConfetti);
        }
        
        updateConfetti();
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    new SurpriseWebsite();
});

// Prevent zoom on double tap for mobile
let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
    const now = new Date().getTime();
    if (now - lastTouchEnd <= 300) {
        e.preventDefault();
    }
    lastTouchEnd = now;
}, false);