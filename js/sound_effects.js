document.addEventListener('DOMContentLoaded', () => {
    const sounds = ['./media/sound/hover_effect.mp3'];

    sounds.forEach(src => { const a = new Audio(src); a.preload = 'auto'; });

    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            const s = new Audio('./media/sound/hover_effect.mp3');
            s.volume = 0.4;
            s.playbackRate = 0.5 + Math.random() * 1.25;
            s.play().catch(() => {});
        });
    });
});