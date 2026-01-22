document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const copyBtn = document.getElementById('copy-btn');
    const resultSection = document.getElementById('result-section');
    const outputPrompt = document.getElementById('output-prompt');

    generateBtn.addEventListener('click', () => {
        // Collect inputs
        const theme = document.getElementById('theme').value || '日常';
        const characters = document.getElementById('characters').value || '特に指定なし';
        const style = document.getElementById('style').value;
        const p1 = document.getElementById('panel1').value;
        const p2 = document.getElementById('panel2').value;
        const p3 = document.getElementById('panel3').value;
        const p4 = document.getElementById('panel4').value;

        if (!p1 || !p2 || !p3 || !p4) {
            alert('すべてのコマの内容を入力してください。');
            return;
        }

        // Generate Prompt
        const prompt = `
# 4-Panel Manga Structure (4コマ漫画)
Art Style: ${style}
Theme: ${theme}
Character Descriptions: ${characters}

Layout: 4 vertical panels in a single strip.

## Panel 1: (Ki - 起)
Description: ${p1}

## Panel 2: (Sho - 承)
Description: ${p2}

## Panel 3: (Ten - 転)
Description: ${p3}

## Panel 4: (Ketsu - 結)
Description: ${p4}

Instructions for Image Generator:
- Maintain character consistency across all panels.
- Use speech bubbles or visual cues as appropriate.
- Ensure the transition between panels is clear.
        `.trim();

        // Display results
        outputPrompt.textContent = prompt;
        resultSection.classList.remove('hidden');
        
        // Scroll to results
        resultSection.scrollIntoView({ behavior: 'smooth' });
        
        // Button animation
        generateBtn.classList.add('pulse');
        setTimeout(() => generateBtn.classList.remove('pulse'), 500);
    });

    copyBtn.addEventListener('click', () => {
        const text = outputPrompt.textContent;
        navigator.clipboard.writeText(text).then(() => {
            const originalText = copyBtn.textContent;
            copyBtn.textContent = 'コピー完了！';
            copyBtn.style.background = 'var(--primary)';
            copyBtn.style.color = 'var(--manga-black)';
            
            setTimeout(() => {
                copyBtn.textContent = originalText;
                copyBtn.style.background = 'transparent';
                copyBtn.style.color = 'var(--primary)';
            }, 2000);
        });
    });
});
