document.addEventListener('DOMContentLoaded', () => {
    const stepsContainer = document.getElementById('steps-container');
    const addStepBtn = document.getElementById('add-step');
    const manualForm = document.getElementById('manual-form');
    const resultSection = document.getElementById('result-section');
    const promptOutput = document.getElementById('prompt-output');
    const copyBtn = document.getElementById('copy-btn');

    let stepCount = 1;

    // Add new step
    addStepBtn.addEventListener('click', () => {
        stepCount++;
        const stepItem = document.createElement('div');
        stepItem.className = 'step-item';
        stepItem.innerHTML = `
            <div class="step-header">
                <span class="step-number">Step ${stepCount}</span>
                <button type="button" class="remove-step">削除</button>
            </div>
            <div class="form-group">
                <label>行動の説明</label>
                <input type="text" class="step-desc" placeholder="例：手を あらう" required>
            </div>
        `;
        stepsContainer.appendChild(stepItem);

        // Remove step logic
        stepItem.querySelector('.remove-step').addEventListener('click', () => {
            stepItem.remove();
            updateStepNumbers();
        });
    });

    function updateStepNumbers() {
        const steps = stepsContainer.querySelectorAll('.step-item');
        stepCount = steps.length;
        steps.forEach((step, index) => {
            step.querySelector('.step-number').textContent = `Step ${index + 1}`;
        });
    }

    // Generate Prompt
    manualForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const title = document.getElementById('manual-title').value;
        const student = document.getElementById('target-student').value;
        const visual = document.getElementById('visual-style').value;
        const language = document.getElementById('language-level').value;

        const stepInputs = document.querySelectorAll('.step-desc');
        let stepsText = '';
        stepInputs.forEach((input, index) => {
            stepsText += `${index + 1}. ${input.value}\n`;
        });

        const prompt = `
# 特別支援教育用 手順書作成リクエスト
## 1. 基本情報
- タイトル: ${title}
- 対象生徒の特性: ${student || '特になし'}
- 視覚支援スタイル: ${visual}
- 言葉のレベル: ${language}

## 2. 手順の内容
${stepsText}

## 3. AIへの指示
上記の内容に基づき、特別支援教育の生徒が一人で行動できるような「視覚支援付き手順書」の構成案を作成してください。
以下の要素を含めてください：
1. **各ステップの明確な指示文**: 選択された言葉のレベルに合わせ、一文を短く、肯定的な表現で。
2. **イラスト・写真の具体的指示**: 各ステップに添えるべき視覚情報の詳細な描写（画像生成AI用のプロンプトとしても使える内容に）。
3. **環境設定・事前準備の助言**: 生徒が集中しやすい環境作りや、必要な道具の配置について。
4. **フィードバックのポイント**: できた時の褒め方や、次のステップへの促し方。

出力は日本語で、先生がそのまま印刷用資料の構成として使える形式にしてください。
`.trim();

        promptOutput.textContent = prompt;
        resultSection.classList.add('active');

        // Scroll to result
        resultSection.scrollIntoView({ behavior: 'smooth' });
    });

    // Copy to clipboard
    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(promptOutput.textContent).then(() => {
            const originalText = copyBtn.textContent;
            copyBtn.textContent = 'コピーしました！';
            setTimeout(() => {
                copyBtn.textContent = originalText;
            }, 2000);
        });
    });
});
