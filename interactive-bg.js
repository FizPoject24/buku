// Interactive Background Script
class InteractiveBackground {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.container.appendChild(this.canvas);

        this.particles = [];
        this.mouse = { x: null, y: null, radius: 150 };
        this.ripples = [];

        this.init();
        this.animate();
        this.addEventListeners();
    }

    init() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.canvas.style.position = 'absolute';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';

        // Create particles
        const numberOfParticles = 100;
        for (let i = 0; i < numberOfParticles; i++) {
            const size = Math.random() * 3 + 1;
            const x = Math.random() * this.canvas.width;
            const y = Math.random() * this.canvas.height;
            const speedX = (Math.random() - 0.5) * 0.5;
            const speedY = (Math.random() - 0.5) * 0.5;

            this.particles.push({
                x, y, size, speedX, speedY,
                baseX: x, baseY: y,
                density: Math.random() * 30 + 1
            });
        }
    }

    addEventListeners() {
        window.addEventListener('resize', () => {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
        });

        // Mouse Events
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.x;
            this.mouse.y = e.y;
        });

        window.addEventListener('mouseout', () => {
            this.mouse.x = null;
            this.mouse.y = null;
        });

        // Touch Events for Mobile
        window.addEventListener('touchstart', (e) => {
            // e.preventDefault(); // Prevent scrolling while interacting if preferred
            const touch = e.touches[0];
            this.mouse.x = touch.clientX;
            this.mouse.y = touch.clientY;
            this.createRipple(touch.clientX, touch.clientY);
        });

        window.addEventListener('touchmove', (e) => {
            const touch = e.touches[0];
            this.mouse.x = touch.clientX;
            this.mouse.y = touch.clientY;
        });

        window.addEventListener('touchend', () => {
            this.mouse.x = null;
            this.mouse.y = null;
        });

        // Enable pointer events for clicks (Desktop)
        this.canvas.style.pointerEvents = 'auto';
        this.canvas.addEventListener('click', (e) => {
            this.createRipple(e.x, e.y);
        });
    }

    createRipple(x, y) {
        this.ripples.push({
            x, y,
            radius: 0,
            maxRadius: 200,
            alpha: 1,
            speed: 3
        });

        // Create particle burst
        for (let i = 0; i < 20; i++) {
            const angle = (Math.PI * 2 * i) / 20;
            const speed = Math.random() * 3 + 2;

            this.particles.push({
                x, y,
                size: Math.random() * 2 + 1,
                speedX: Math.cos(angle) * speed,
                speedY: Math.sin(angle) * speed,
                baseX: x, baseY: y,
                density: 1,
                life: 100
            });
        }
    }

    drawParticles() {
        this.particles.forEach((particle, index) => {
            // Handle temporary particles (from burst)
            if (particle.life !== undefined) {
                particle.life--;
                if (particle.life <= 0) {
                    this.particles.splice(index, 1);
                    return;
                }
            }

            // Mouse interaction
            if (this.mouse.x !== null && this.mouse.y !== null) {
                const dx = this.mouse.x - particle.x;
                const dy = this.mouse.y - particle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                const forceDirectionX = dx / distance;
                const forceDirectionY = dy / distance;
                const maxDistance = this.mouse.radius;
                const force = (maxDistance - distance) / maxDistance;

                if (distance < this.mouse.radius) {
                    const directionX = forceDirectionX * force * particle.density;
                    const directionY = forceDirectionY * force * particle.density;
                    particle.x -= directionX;
                    particle.y -= directionY;
                }
            }

            // Return to base position
            if (!particle.life) {
                const dx = particle.baseX - particle.x;
                const dy = particle.baseY - particle.y;
                particle.x += dx * 0.05;
                particle.y += dy * 0.05;
            }

            // Move particle
            particle.x += particle.speedX;
            particle.y += particle.speedY;

            // Bounce off edges
            if (particle.x < 0 || particle.x > this.canvas.width) {
                particle.speedX *= -1;
            }
            if (particle.y < 0 || particle.y > this.canvas.height) {
                particle.speedY *= -1;
            }

            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);

            // Color based on theme
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            const alpha = particle.life ? particle.life / 100 : 0.6;

            if (isDark) {
                this.ctx.fillStyle = `rgba(102, 126, 234, ${alpha})`;
            } else {
                this.ctx.fillStyle = `rgba(102, 126, 234, ${alpha})`;
            }

            this.ctx.fill();

            // Connect nearby particles
            this.particles.forEach(otherParticle => {
                const dx = particle.x - otherParticle.x;
                const dy = particle.y - otherParticle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 100) {
                    this.ctx.beginPath();
                    this.ctx.strokeStyle = `rgba(102, 126, 234, ${0.2 * (1 - distance / 100)})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.moveTo(particle.x, particle.y);
                    this.ctx.lineTo(otherParticle.x, otherParticle.y);
                    this.ctx.stroke();
                }
            });
        });
    }

    drawRipples() {
        this.ripples.forEach((ripple, index) => {
            ripple.radius += ripple.speed;
            ripple.alpha -= 0.02;

            if (ripple.alpha <= 0) {
                this.ripples.splice(index, 1);
                return;
            }

            this.ctx.beginPath();
            this.ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
            this.ctx.strokeStyle = `rgba(102, 126, 234, ${ripple.alpha})`;
            this.ctx.lineWidth = 2;
            this.ctx.stroke();

            // Inner ripple
            this.ctx.beginPath();
            this.ctx.arc(ripple.x, ripple.y, ripple.radius * 0.7, 0, Math.PI * 2);
            this.ctx.strokeStyle = `rgba(118, 75, 162, ${ripple.alpha * 0.5})`;
            this.ctx.lineWidth = 1;
            this.ctx.stroke();
        });
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.drawParticles();
        this.drawRipples();

        requestAnimationFrame(() => this.animate());
    }
}

// Initialize interactive backgrounds
document.addEventListener('DOMContentLoaded', () => {
    // For login page
    const loginBg = document.querySelector('.login-page .animated-bg');
    if (loginBg) {
        loginBg.id = 'loginBg';
        new InteractiveBackground('loginBg');
    }

    // For dashboard page
    const dashboardBg = document.querySelector('.dashboard-page .animated-bg');
    if (dashboardBg) {
        dashboardBg.id = 'dashboardBg';
        new InteractiveBackground('dashboardBg');
    }
});
