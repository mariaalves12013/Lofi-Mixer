const soundCards = document.querySelectorAll('.sound-card');
const saveBtn = document.getElementById('save-btn');

soundCards.forEach(card => {
    const slider = card.querySelector('.volume-slider');
    const audio = card.querySelector('audio');

    slider.addEventListener('input', (e) => {
        const value = e.target.value;
        audio.volume = value;

        if (value > 0) {
            audio.play();
            card.classList.add('active');
        } else {
            audio.pause();
            card.classList.remove('active');
        }
    });
});

// Salvar no LocalStorage
saveBtn.addEventListener('click', () => {
    const preferences = {};
    
    soundCards.forEach(card => {
        const soundName = card.getAttribute('data-sound');
        const volume = card.querySelector('.volume-slider').value;
        preferences[soundName] = volume;
    });

    localStorage.setItem('lofiMix', JSON.stringify(preferences));
    alert('Mixagem salva com sucesso! 🎧');
});

// Carregar preferências ao abrir a página
window.addEventListener('load', () => {
    const savedMix = JSON.parse(localStorage.getItem('lofiMix'));
    
    if (savedMix) {
        soundCards.forEach(card => {
            const soundName = card.getAttribute('data-sound');
            if (savedMix[soundName] > 0) {
                const slider = card.querySelector('.volume-slider');
                const audio = card.querySelector('audio');
                
                slider.value = savedMix[soundName];
                audio.volume = savedMix[soundName];
                // Nota: O áudio só toca após o primeiro clique do usuário devido às políticas do navegador
            }
        });
    }
});