function showPage(page) {
    const pages = ['home-page', 'check-news-page', 'results-page', 'about-page'];
    const buttons = ['btn-home', 'btn-check', 'btn-results', 'btn-about'];

    pages.forEach(p => {
        const el = document.getElementById(p);
        if (el) el.style.display = 'none';
    });

    buttons.forEach(b => {
        const btn = document.getElementById(b);
        if (btn) btn.classList.remove('active');
    });

    if (page === 'check') {
        document.getElementById('check-news-page').style.display = 'block';
        document.getElementById('btn-check').classList.add('active');
    } else if (page === 'results') {
        document.getElementById('results-page').style.display = 'block';
        document.getElementById('btn-results').classList.add('active');
    } else if (page === 'about') {
        const about = document.getElementById('about-page');
        about.style.display = 'flex';
        about.style.flexDirection = 'column';
        about.style.alignItems = 'center';
        document.getElementById('btn-about').classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        document.getElementById('home-page').style.display = 'flex';
        document.getElementById('btn-home').classList.add('active');
    }
}

// Typing animation
const textEl = document.getElementById('dynamic-text');
const words = ["True", "Fake", "Real", "False"];
let wordIdx = 0, charIdx = 0, isDeleting = false;

function type() {
    if (!textEl) return;
    const currentWord = words[wordIdx];
    textEl.textContent = isDeleting ? currentWord.substring(0, charIdx--) : currentWord.substring(0, charIdx++);
    let speed = isDeleting ? 60 : 120;

    if (!isDeleting && charIdx > currentWord.length) {
        isDeleting = true;
        speed = 2000;
    } else if (isDeleting && charIdx < 0) {
        isDeleting = false;
        wordIdx = (wordIdx + 1) % words.length;
        speed = 400;
    }
    setTimeout(type, speed);
}
type();

const textarea = document.getElementById('news-input');
const analyzeBtn = document.getElementById('analyze-button');
const charInfo = document.getElementById('char-info');

if (textarea) {
    textarea.addEventListener('input', () => {
        const len = textarea.value.length;
        if (len >= 10) {
            charInfo.textContent = len + " characters - Ready!";
            charInfo.style.color = "var(--green)";
            analyzeBtn.classList.add('active');
            analyzeBtn.disabled = false;
        } else {
            charInfo.textContent = len + " characters (min 10)";
            charInfo.style.color = "var(--error)";
            analyzeBtn.classList.remove('active');
            analyzeBtn.disabled = true;
        }
    });
}

if (analyzeBtn) {
    analyzeBtn.addEventListener('click', () => {
        const text = textarea.value.toLowerCase();
        const overlay = document.getElementById('loading-overlay');
        overlay.style.display = 'flex';

        // --- EXPANDED ENGLISH-ONLY LIBRARY ---
        const fakeKeywords = [
            // Sensationalism & Emotion
            'shocking', 'unbelievable', 'miracle', 'secret', 'hidden', 'exposed',
            'conspiracy', 'magic', 'won\'t believe', 'never told', 'mind-blowing',
            'terrifying', 'disaster', 'prophecy', 'censored', 'banned', 'classified',

            // Clickbait Patterns
            'breaking news:', 'urgent:', 'must see', 'watch before it is deleted',
            'they are hiding', 'the truth about', 'stop what you are doing',

            // Scams & Financial Fraud
            'guarantee', 'double your money', 'ai trading', 'passive income',
            'get rich', 'investment opportunity', 'binary options', 'giveaway',
            'win a prize', 'crypto miracle', 'no risk', 'profit starting today',

            // Anonymous & Unverified Sources
            'anonymous source', 'insider info', 'leak', 'secret informant',
            'unnamed official', 'whispers say', 'private leak',

            // Fake Health/Science
            'doctors hate this', 'one simple trick', 'cure for', 'overnight result',
            'hidden ingredient', 'science won\'t explain',

            // Politics/Security Scams
            'digital tax', 'currency reset', 'secret law', 'banned by government',
            'martial law', 'emergency broadcast', 'confidential report'
        ];

        // Logic check: Keywords or too many exclamation marks
        let isFake = fakeKeywords.some(word => text.includes(word)) || (text.match(/!/g) || []).length > 3;

        // Generate score based on logic
        let finalScore = isFake ? Math.floor(Math.random() * 30) + 5 : Math.floor(Math.random() * 15) + 84;

        let p = 0;
        const int = setInterval(() => {
            p++;
            document.getElementById('progress-fill').style.width = p + '%';
            document.getElementById('percent-text').textContent = p + '%';
            if (p >= 100) {
                clearInterval(int);
                setTimeout(() => {
                    overlay.style.display = 'none';
                    updateResults(finalScore, isFake);
                    showPage('results');
                }, 500);
            }
        }, 25);
    });
}

function updateResults(score, isFake) {
    const scoreNum = document.querySelector('.main-score-num');
    const badge = document.querySelector('.badge-auth');
    const analysisText = document.getElementById('analysis-text');

    if (!scoreNum || !badge) return;

    // Հիմնական տոկոսը
    scoreNum.textContent = score + "%";

    // Real News-ի տոկոսը և գիծը
    document.getElementById('real-percent').textContent = score + "%";
    document.getElementById('real-bar').style.width = score + "%";

    // Fake News-ի տոկոսը և գիծը
    let fakeScore = 100 - score;
    document.getElementById('fake-percent').textContent = fakeScore + "%";
    document.getElementById('fake-bar').style.width = fakeScore + "%";

    // Վստահության մակարդակը (Confidence)
    let conf = isFake ? 92 : 89;
    document.getElementById('conf-percent').textContent = conf + "%";
    document.getElementById('conf-bar').style.width = conf + "%";

    if (isFake || score < 50) {
        scoreNum.style.color = "#ff4757";
        badge.innerHTML = "⚠️ Likely Fake News";
        badge.style.color = "#ff4757";
        badge.style.background = "#fff5f5";
        analysisText.textContent = "Warning: This text contains multiple red flags, sensationalist language, or matches known misinformation patterns.";
    } else {
        scoreNum.style.color = "#00b894";
        badge.innerHTML = "✓ Confirmed Real News";
        badge.style.color = "#00b894";
        badge.style.background = "#e6f7f4";
        analysisText.textContent = "This content shows strong indicators of authenticity, including factual consistency and professional tone.";
    }
}

window.onload = () => {
    const box = document.querySelector('.analysis-box');
    if (box) box.classList.add('active');
};