document.addEventListener('DOMContentLoaded', () => {
    const promptForm = document.getElementById('prompt-form');
    const generateBtn = document.getElementById('generate-btn');
    const copyBtn = document.getElementById('copy-btn');
    const resultArea = document.getElementById('result-area');
    const outputText = document.getElementById('output-text');

    // Smooth scroll function
    const scrollToResult = () => {
        resultArea.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    promptForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Collect basic settings
        const theme = document.getElementById('theme').value;
        const style = document.getElementById('style').value;
        const characters = document.getElementById('characters').value || 'Default consistency';

        // Collect panels
        const p1 = document.getElementById('panel1').value;
        const p2 = document.getElementById('panel2').value;
        const p3 = document.getElementById('panel3').value;
        const p4 = document.getElementById('panel4').value;

        // Construct the structured prompt
        const prompt = `
# 4-Panel Manga Commission (Sequential Storytelling)
## Artistic Style
- Format: 4-panel vertical manga strip (4コマ漫画).
- Visual Aesthetics: ${style}
- Core Theme: ${theme}

## Character Reference Data
${characters}

## Narrative Sequential Layout
### Panel 1: [Introduction - 起]
- Description: ${p1}

### Panel 2: [Development - 承]
- Description: ${p2}

### Panel 3: [Twist - 転]
- Description: ${p3}

### Panel 4: [Conclusion - 結]
- Description: ${p4}

## Technical Requirements for Image Generator
1. Maintain strict character consistency across all four panels (features, clothing, hair).
2. Use clear panel borders to separate the story beats.
3. Ensure the artistic style remains uniform throughout.
4. If applicable, keep backgrounds consistent with the established theme.
        `.trim();

        // Update UI
        outputText.textContent = prompt;
        resultArea.classList.remove('hidden');

        // Button Feedback
        generateBtn.classList.add('active');
        const btnText = generateBtn.querySelector('.btn-text');
        const originalText = btnText.textContent;
        btnText.textContent = '生成完了！';

        setTimeout(() => {
            btnText.textContent = originalText;
            generateBtn.classList.remove('active');
        }, 1500);

        // Scroll to the result
        setTimeout(scrollToResult, 100);
    });

    // Copy to Clipboard Logic
    copyBtn.addEventListener('click', () => {
        const textToCopy = outputText.textContent;

        navigator.clipboard.writeText(textToCopy).then(() => {
            const btnText = copyBtn.querySelector('.copy-text');
            const originalText = btnText.textContent;

            btnText.textContent = 'コピーしました！';
            copyBtn.style.background = 'var(--primary)';
            copyBtn.style.color = 'var(--manga-black)';

            setTimeout(() => {
                btnText.textContent = originalText;
                copyBtn.style.background = 'transparent';
                copyBtn.style.color = 'var(--primary)';
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy: ', err);
            alert('コピーに失敗しました。');
        });
    });

    // Add visual interaction to panel cards
    const panelCards = document.querySelectorAll('.panel-card');
    panelCards.forEach(card => {
        const textarea = card.querySelector('textarea');
        textarea.addEventListener('focus', () => {
            card.style.borderColor = 'var(--primary)';
            card.style.transform = 'translateY(-5px) scale(1.02)';
        });
        textarea.addEventListener('blur', () => {
            card.style.borderColor = 'var(--border)';
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
});
