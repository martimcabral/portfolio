const letters = 'ΛABCDEFGHIJKLMNOPQRSTUVWXYZ';
const nameHeaderSpans = document.querySelectorAll('#nameHeaderSpan');
const webdevHeaderSpans = document.querySelectorAll('#webdevHeaderSpan');

window.addEventListener('load', () => {
    const allSpans = [...nameHeaderSpans, ...webdevHeaderSpans];
    
    allSpans.forEach((span, index) => {
        const finalLetter = span.textContent;
        let iterations = 0;
        const maxIterations = 5;
        
        const interval = setInterval(() => {
            span.textContent = letters[Math.floor(Math.random() * letters.length)];
            iterations++;
            
            if (iterations >= maxIterations) {
                span.textContent = finalLetter;
                clearInterval(interval);
            }
        }, 50 + index * 30);
    });
});