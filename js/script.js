// Snowflake Animation
function createSnowflakes() {
    const snowContainer = document.querySelector('.snow-container');
    const snowflakeCount = 50;
    
    for (let i = 0; i < snowflakeCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.innerHTML = '❄';
        
        // Random properties
        snowflake.style.position = 'absolute';
        snowflake.style.color = 'white';
        snowflake.style.left = Math.random() * 100 + '%';
        snowflake.style.fontSize = (Math.random() * 15 + 10) + 'px';
        snowflake.style.opacity = Math.random() * 0.6 + 0.4;
        snowflake.style.animation = `snowfall ${Math.random() * 3 + 5}s linear infinite`;
        snowflake.style.animationDelay = Math.random() * 5 + 's';
        
        snowContainer.appendChild(snowflake);
    }
}

// Snowfall Animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes snowfall {
        from {
            transform: translateY(-10px) rotate(0deg);
        }
        to {
            transform: translateY(650px) rotate(360deg);
        }
    }
`;
document.head.appendChild(style);

// Smooth Scroll for Navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerOffset = 80;
            const elementPosition = targetSection.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Active Navigation Highlight
function highlightActiveSection() {
    const sections = document.querySelectorAll('.section, .main-visual');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.style.background = 'rgba(255, 255, 255, 0.2)';
            link.style.color = '#FFFFFF';
            
            if (link.getAttribute('href') === '#' + current) {
                link.style.background = '#FFD700';
                link.style.color = '#FF69B4';
            }
        });
    });
}

// Scroll Reveal Animation
function scrollReveal() {
    const reveals = document.querySelectorAll('.section, .tradition-card, .symbol-item, .world-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    reveals.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease-out';
        observer.observe(element);
    });
}

// Card Hover Sound Effect (Visual Feedback)
function addCardInteraction() {
    const cards = document.querySelectorAll('.tradition-card, .world-card, .symbol-item');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('click', function() {
            this.style.animation = 'cardClick 0.3s ease';
        });
    });
}

// Add card click animation
const cardClickStyle = document.createElement('style');
cardClickStyle.textContent = `
    @keyframes cardClick {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(0.95);
        }
    }
`;
document.head.appendChild(cardClickStyle);

// Parallax Effect for Main Visual
function parallaxEffect() {
    window.addEventListener('scroll', () => {
        const visual = document.querySelector('.main-visual');
        const scrolled = window.pageYOffset;
        const parallax = scrolled * 0.5;
        
        if (visual) {
            visual.style.transform = `translateY(${parallax}px)`;
        }
    });
}

// Random Icon Movement in Message Section
function animateMessageIcons() {
    const icons = document.querySelectorAll('.message-icons span');
    
    setInterval(() => {
        icons.forEach((icon, index) => {
            setTimeout(() => {
                icon.style.transition = 'transform 0.5s ease';
                icon.style.transform = `translateY(-10px)`;
                
                setTimeout(() => {
                    icon.style.transform = `translateY(0)`;
                }, 500);
            }, index * 100);
        });
    }, 3000);
}

// Add sparkle effect on hover
function addSparkleEffect() {
    const cards = document.querySelectorAll('.tradition-card, .world-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function(e) {
            const sparkle = document.createElement('span');
            sparkle.innerHTML = '✨';
            sparkle.style.position = 'absolute';
            sparkle.style.left = e.offsetX + 'px';
            sparkle.style.top = e.offsetY + 'px';
            sparkle.style.fontSize = '20px';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.animation = 'sparkle 1s ease-out';
            
            this.style.position = 'relative';
            this.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 1000);
        });
    });
}

// Sparkle animation
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkle {
        0% {
            opacity: 1;
            transform: scale(0) rotate(0deg);
        }
        100% {
            opacity: 0;
            transform: scale(1.5) rotate(180deg);
        }
    }
`;
document.head.appendChild(sparkleStyle);

// Christmas countdown (optional feature)
function christmasCountdown() {
    const today = new Date();
    const currentYear = today.getFullYear();
    let christmas = new Date(currentYear, 11, 25); // December 25
    
    // If Christmas has passed this year, set to next year
    if (today > christmas) {
        christmas = new Date(currentYear + 1, 11, 25);
    }
    
    const timeDiff = christmas - today;
    const daysUntilChristmas = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
    
    console.log(`크리스마스까지 ${daysUntilChristmas}일 남았습니다! 🎄`);
}

// Add floating animation to tree illustration
function floatingTree() {
    const tree = document.querySelector('.tree-illustration');
    
    if (tree) {
        tree.style.animation = 'float 3s ease-in-out infinite';
    }
}

// Floating animation
const floatStyle = document.createElement('style');
floatStyle.textContent = `
    @keyframes float {
        0%, 100% {
            transform: translateY(0) rotate(0deg);
        }
        50% {
            transform: translateY(-20px) rotate(5deg);
        }
    }
`;
document.head.appendChild(floatStyle);

// Initialize all functions when page loads
document.addEventListener('DOMContentLoaded', () => {
    createSnowflakes();
    highlightActiveSection();
    scrollReveal();
    addCardInteraction();
    parallaxEffect();
    animateMessageIcons();
    addSparkleEffect();
    christmasCountdown();
    floatingTree();
    
    console.log('🎄 Merry Christmas! 메리 크리스마스! 🎄');
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Add easter egg - click on logo
const logo = document.querySelector('.logo');
if (logo) {
    let clickCount = 0;
    logo.addEventListener('click', () => {
        clickCount++;
        if (clickCount === 5) {
            alert('🎅 Ho Ho Ho! 메리 크리스마스! 🎄');
            clickCount = 0;
        }
    });
}
