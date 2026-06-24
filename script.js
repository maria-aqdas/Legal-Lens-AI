const content = {
    en: {
        title: "Analysis Report",
        risk: "Medium Risk",
        rec: "BE CAREFUL ⚠️",
        warnTitle: "Critical Warnings",
        prosTitle: "Key Strengths",
        docTitle: "Document Highlights",
        docText: "This agreement contains <span class='highlight-premium'>hidden charges</span> and unclear terms.",
        copyBtn: "Copy Analysis",
        printBtn: "Print PDF",
        warns: ["Hidden charges detected", "Auto-renewal clause present", "Vague termination policy"],
        pros: ["Clear refund policy", "Defined agreement duration", "Standard liability limits"]
    },
    ur: {
        title: "تجزیاتی رپورٹ",
        risk: "درمیانہ خطرہ",
        rec: "احتیاط برتیں ⚠️",
        warnTitle: "اہم انتباہات",
        prosTitle: "مثبت پہلو",
        docTitle: "دستاویزی جھلکیاں",
        docText: "اس معاہدے میں <span class='highlight-premium'>پوشیدہ چارجز</span> اور غیر واضح شرائط موجود ہیں۔",
        copyBtn: "رپورٹ کاپی کریں",
        printBtn: "پرنٹ نکالیں",
        warns: ["پوشیدہ چارجز پائے گئے", "خودکار تجدید کی شق موجود ہے", "خاتمے کی پالیسی غیر واضح ہے"],
        pros: ["واضح واپسی کی پالیسی", "معاہدے کی مدت واضح ہے", "ذمہ داری کی معیاری حدود"]
    }
};

let currentLang = 'en';
const reportScore = 65; // Final Demo Score[cite: 3]

function updateUI(lang) {
    currentLang = lang;
    const data = content[lang];
    
    // Core Elements Update
    document.getElementById('main-title').innerText = data.title;
    document.getElementById('risk-level').innerText = data.risk;
    document.getElementById('recommendation-text').innerText = data.rec;
    
    // Section Headers with Icons[cite: 3]
    document.getElementById('warn-title').innerHTML = `<i class="fas fa-exclamation-triangle"></i> ${data.warnTitle}`;
    document.getElementById('pros-title').innerHTML = `<i class="fas fa-check-circle"></i> ${data.prosTitle}`;
    document.getElementById('doc-title').innerHTML = `<i class="fas fa-file-alt"></i> ${data.docTitle}`;
    
    // Dynamic Document Text Translation
    document.getElementById('document-text').innerHTML = data.docText;

    // Button Text
    document.getElementById('copy-btn-text').innerText = data.copyBtn;
    document.getElementById('print-btn-text').innerText = data.printBtn;

    // RTL & Font Switching Logic[cite: 3]
    document.body.dir = lang === 'ur' ? 'rtl' : 'ltr';
    document.body.classList.toggle('urdu-font', lang === 'ur');

    // Warning & Pros Lists
    const warnList = document.getElementById('warnings-list');
    warnList.innerHTML = data.warns.map(w => `<div style="margin-bottom:10px;">🚫 ${w}</div>`).join('');

    const prosList = document.getElementById('pros-list');
    prosList.innerHTML = data.pros.map(p => `<div style="margin-bottom:10px;">💎 ${p}</div>`).join('');
}

// Member 2 Task: Animated Score Circle[cite: 3]
function animateScore() {
    let count = 0;
    const scoreEl = document.getElementById('score-value');
    const progress = document.querySelector('.circular-progress');
    
    const timer = setInterval(() => {
        if (count >= reportScore) {
            clearInterval(timer);
        } else {
            count++;
            scoreEl.innerText = count + "%";
            // Color Shift Logic
            let color = count > 80 ? '#10b981' : (count > 50 ? '#f59e0b' : '#ef4444');
            progress.style.background = `conic-gradient(${color} ${count * 3.6}deg, #f1f5f9 0deg)`;
        }
    }, 15);
}

function switchLang(lang) {
    document.getElementById('en-btn').classList.toggle('active', lang === 'en');
    document.getElementById('ur-btn').classList.toggle('active', lang === 'ur');
    updateUI(lang);
}

function copyReport() {
    const msg = currentLang === 'ur' ? "رپورٹ کاپی کر لی گئی ہے!" : "Analysis Copied to Clipboard!";
    alert(msg);
}

function printReport() {
    window.print();
}

// Initial Load
window.onload = () => {
    updateUI('en');
    animateScore();
};