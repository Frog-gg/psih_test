document.addEventListener('DOMContentLoaded', () => {
    const session = JSON.parse(localStorage.getItem('currentUser'));
    if (!session?.id) {
        window.location.href = 'login.html'; 
        return;
    }

    const userNameEl = document.getElementById('userName');
    const userEmailEl = document.getElementById('userEmail');
    const userAvatarEl = document.getElementById('userAvatar');
    
    if (userNameEl) userNameEl.textContent = session.username;
    if (userEmailEl) userEmailEl.textContent = session.email;
    if (userAvatarEl) userAvatarEl.textContent = session.username.charAt(0).toUpperCase();

    loadProfileData(session.id);
    
    //  Аккордеон для общей истории
    const historyToggle = document.getElementById('historyToggle');
    const historyContent = document.getElementById('historyContent');
    const historyArrow = document.getElementById('historyArrow');
    
    if (historyToggle && historyContent && historyArrow) {
        historyToggle.addEventListener('click', () => {
            historyContent.classList.toggle('collapsed');
            historyArrow.classList.toggle('collapsed');
        });
    }

    //  Делегирование событий для раскрытия конкретных результатов
    const resultsList = document.getElementById('resultsList');
    if (resultsList) {
        resultsList.addEventListener('click', (e) => {
            const header = e.target.closest('.result-header');
            if (!header) return;

            const content = header.nextElementSibling;
            const arrow = header.querySelector('.arrow-small');
            
            if (content.style.display === 'none') {
                content.style.display = 'block';
                arrow.style.transform = 'rotate(180deg)';
            } else {
                content.style.display = 'none';
                arrow.style.transform = 'rotate(0deg)';
            }
        });
    }
});

function loadProfileData(userId) {
    const all = JSON.parse(localStorage.getItem('testResults') || '[]');
    const userRes = all.filter(r => String(r.userId) === String(userId));

    const testsCountEl = document.getElementById('testsCount');
    if (testsCountEl) testsCountEl.textContent = userRes.length;


    if (userRes.length > 0) {
    renderResults(userRes);
    }
    // if (userRes.length > 0) {
    //     const avg = Math.round(userRes.reduce((s, r) => s + r.percentage, 0) / userRes.length);
    //     const avgScoreEl = document.getElementById('avgScore');
    //     if (avgScoreEl) avgScoreEl.textContent = avg + '%';
    //     renderResults(userRes);
    // }
}

function renderResults(results) {
    const container = document.getElementById('resultsList');
    if (!container) return;
    
    container.innerHTML = '';
    
    results.slice().reverse().forEach(r => {
        const color = r.score >= 36 ? 'bad' : r.score >= 22 ? 'medium' : 'good';
        
        // Генерация списка вопросов, если они есть
        let detailsHtml = '';
        if (r.details && r.details.length > 0) {
            detailsHtml = `
                <ul class="answers-list">
                    ${r.details.map((item, idx) => `
                        <li>
                            <span class="q-text">${idx + 1}. ${item.question}</span>
                            <span class="q-score-badge score-${item.userScore}">${item.userScore}</span>
                        </li>
                    `).join('')}
                </ul>
            `;
        } else {
            detailsHtml = '<p style="color:#a0aec0; font-size:0.9rem; margin-top:10px;">Детализация недоступна для этого результата.</p>';
        }

        container.innerHTML += `
            <div class="result-card ${color}">
                <div class="result-header">
                    <div class="result-main-info">
                        <strong>${r.testName}</strong>
                        <span class="result-date">${r.date}</span>
                    </div>
                    <div class="result-summary">
                        <span>${r.score} / ${r.maxScore}</span>
                        <span class="arrow-small">▼</span>
                    </div>
                </div>
                <div class="result-content" style="display:none;">
                    <div class="result-level-text">${r.level}</div>
                    ${detailsHtml}
                </div>
            </div>
        `;
    });
}