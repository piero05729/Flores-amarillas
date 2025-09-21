    // Variables globales
    let flowersFound = 0;
    const totalFlowers = 8;
    const messages = [
        "Gracias por nunca dejarme solo  💛",
        "te amo 9 millones 🌻",
        "Recuerda que a pesar de la distancia siempre estaré para ti☀️",
        "mi petota hemotaaaaa, te amo🌼",
        "Eres mi orgullo mas grande 💎",
        "Serás la mejor enfermera del mundoooooo, creo mucho enti🌹",
        "Los planes de Dios ... son perfectos💓",
        "Eres mi casualidad más linda , te adoro! 😊"
    ];

    // Inicialización
    document.addEventListener('DOMContentLoaded', function() {
        createFallingFlowers();
        createFloatingFlowers();
        updateCounter();
        startBackgroundMusic();
    });

    // Crear flores cayendo de fondo
    function createFallingFlowers() {
        const container = document.getElementById('fallingFlowers');
        const flowers = ['🌻', '🌻', '🌻', '🌻', '🌻', '🌻'];
        
        setInterval(() => {
            const flower = document.createElement('div');
            flower.className = 'falling-flower';
            flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
            flower.style.left = Math.random() * 100 + '%';
            flower.style.animationDuration = (Math.random() * 3 + 2) + 's';
            flower.style.fontSize = (Math.random() * 10 + 15) + 'px';
            
            container.appendChild(flower);
            
            // Remover la flor después de que termine la animación
            setTimeout(() => {
                if (flower.parentNode) {
                    flower.parentNode.removeChild(flower);
                }
            }, 5000);
        }, 300);
    }

    // Crear flores flotantes interactivas
    function createFloatingFlowers() {
        const container = document.getElementById('floatingFlowers');
        const flowers = ['🌻', '🌻', '🌻', '🌻'];
        
        for (let i = 0; i < totalFlowers; i++) {
            const flower = document.createElement('div');
            flower.className = 'floating-flower';
            flower.textContent = flowers[i % flowers.length];
            flower.id = `flower-${i}`;
            
            // Posición aleatoria pero visible
            const x = Math.random() * (window.innerWidth - 100) + 50;
            const y = Math.random() * (window.innerHeight - 200) + 100;
            
            flower.style.left = x + 'px';
            flower.style.top = y + 'px';
            flower.style.animationDelay = Math.random() * 2 + 's';
            
            // Evento de clic
            flower.addEventListener('click', function() {
                collectFlower(this, i);
            });
            
            container.appendChild(flower);
        }
    }

    // Recolectar flor
    function collectFlower(flowerElement, flowerIndex) {
        if (flowerElement.classList.contains('collected')) return;
        
        flowerElement.classList.add('collected');
        flowerElement.style.animation = 'collect 0.5s ease-out forwards';
        
        // Mostrar mensaje
        showMessage(messages[flowerIndex]);
        
        // Actualizar contador
        flowersFound++;
        updateCounter();
        
        // Verificar si se completaron todas las flores
        if (flowersFound >= totalFlowers) {
            setTimeout(() => {
                showFinalScreen();
            }, 2000);
        }
    }

    // Mostrar mensaje
    function showMessage(message) {
        const popup = document.getElementById('messagePopup');
        const messageText = document.getElementById('messageText');
        
        messageText.textContent = message;
        popup.style.display = 'flex';
        
        // Efecto de sonido (simulado con vibración en móvil)
        if (navigator.vibrate) {
            navigator.vibrate(200);
        }
    }

    // Cerrar mensaje
    function closeMessage() {
        const popup = document.getElementById('messagePopup');
        popup.style.display = 'none';
    }

    // Actualizar contador
    function updateCounter() {
        document.getElementById('flowerCount').textContent = flowersFound;
    }

    // Mostrar pantalla final
    function showFinalScreen() {
        const finalScreen = document.getElementById('finalScreen');
        finalScreen.style.display = 'flex';
        
        // Efecto de confeti
        createConfetti();
    }

    // Crear efecto de confeti
    function createConfetti() {
        const colors = ['#ffeb3b', '#ffc107', '#ff9800', '#ff5722'];
        
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '30';
            
            document.body.appendChild(confetti);
            
            // Animación de caída
            confetti.animate([
                { transform: 'translateY(0px) rotate(0deg)', opacity: 1 },
                { transform: `translateY(${window.innerHeight + 100}px) rotate(720deg)`, opacity: 0 }
            ], {
                duration: 3000 + Math.random() * 2000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).onfinish = () => {
                confetti.remove();
            };
        }
    }

    // Mostrar regalo
    function showGift() {
        const giftModal = document.getElementById('giftModal');
        giftModal.style.display = 'flex';
        
        // Generar QR code (simulado)
        generateQRCode();
    }

    // Cerrar regalo
    function closeGift() {
        const giftModal = document.getElementById('giftModal');
        giftModal.style.display = 'none';
    }

    // Generar QR code
    function generateQRCode() {
        const qrCode = document.getElementById('qrCode');
        
        // URL especial para Mayly (puedes cambiarla por tu video/carta)
        const specialUrl = "https://www.youtube.com/watch?v=dQw4w9WgXcQ"; // Cambia por tu enlace especial
        
        // Crear un QR code simple usando canvas
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const size = 150;
        canvas.width = size;
        canvas.height = size;
        
        // Patrón simple de QR (simulado)
        const gridSize = 25;
        const cellSize = size / gridSize;
        
        // Fondo blanco
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, size, size);
        
        // Patrón de QR simulado
        ctx.fillStyle = '#000000';
        for (let i = 0; i < gridSize; i++) {
            for (let j = 0; j < gridSize; j++) {
                // Patrón aleatorio pero consistente basado en la posición
                const pattern = (i * j + i + j) % 3;
                if (pattern === 0 || (i < 3 && j < 3) || (i >= gridSize - 3 && j < 3) || (i < 3 && j >= gridSize - 3)) {
                    ctx.fillRect(i * cellSize, j * cellSize, cellSize, cellSize);
                }
            }
        }
        
        // Añadir texto
        qrCode.innerHTML = '';
        qrCode.appendChild(canvas);
        
        // Añadir enlace
        const link = document.createElement('a');
        link.href = specialUrl;
        link.target = '_blank';
        link.style.display = 'block';
        link.style.marginTop = '10px';
        link.style.color = '#ff9800';
        link.style.textDecoration = 'none';
        link.textContent = '🌻 Tu sorpresa especial 🌻';
        qrCode.appendChild(link);
    }

    // Música de fondo
    function startBackgroundMusic() {
        const music = document.getElementById('backgroundMusic');
        
        // Intentar reproducir música (requiere interacción del usuario)
        document.addEventListener('click', function() {
            if (music.paused) {
                music.play().catch(e => {
                    console.log('No se pudo reproducir la música:', e);
                });
            }
        }, { once: true });
    }

    // Animación CSS adicional para recolección
    const style = document.createElement('style');
    style.textContent = `
        @keyframes collect {
            0% {
                transform: scale(1) rotate(0deg);
                opacity: 1;
            }
            50% {
                transform: scale(1.5) rotate(180deg);
                opacity: 0.8;
            }
            100% {
                transform: scale(0) rotate(360deg);
                opacity: 0;
            }
        }
        
        .collected {
            pointer-events: none;
        }
    `;
    document.head.appendChild(style);

    // Efectos de partículas al hacer clic
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('floating-flower')) return;
        
        createClickParticles(e.clientX, e.clientY);
    });

    function createClickParticles(x, y) {
        for (let i = 0; i < 8; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.width = '4px';
            particle.style.height = '4px';
            particle.style.backgroundColor = '#ffeb3b';
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '20';
            
            document.body.appendChild(particle);
            
            const angle = (i / 8) * Math.PI * 2;
            const distance = 50 + Math.random() * 50;
            const endX = x + Math.cos(angle) * distance;
            const endY = y + Math.sin(angle) * distance;
            
            particle.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${endX - x}px, ${endY - y}px) scale(0)`, opacity: 0 }
            ], {
                duration: 1000,
                easing: 'ease-out'
            }).onfinish = () => {
                particle.remove();
            };
        }
    }
