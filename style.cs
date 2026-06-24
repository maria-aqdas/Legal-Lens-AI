:root {
    --primary: #0f172a;
    --accent: #3b82f6;
    --danger: #ef4444;
    --success: #10b981;
}

body {
    background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    font-family: 'Poppins', sans-serif; /* Clean Pro Font */
    margin: 0;
    transition: all 0.3s ease;
}

/* Pro Urdu Typography */
body.urdu-font {
    font-family: 'Noto Nastaliq Urdu', serif;
    line-height: 2.6;
    word-spacing: 2px;
}

.glass-container {
    background: rgba(255, 255, 255, 0.96);
    backdrop-filter: blur(15px);
    border-radius: 30px;
    padding: 40px;
    width: 90%;
    max-width: 950px;
    box-shadow: 0 25px 60px rgba(0,0,0,0.4);
}

.lang-control {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    margin-bottom: 25px;
}

.lang-control button {
    padding: 6px 18px;
    border-radius: 25px;
    border: 1px solid #e2e8f0;
    background: white;
    cursor: pointer;
    font-weight: 600;
    font-family: 'Poppins', sans-serif;
    transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.lang-control button.active {
    background: var(--accent);
    color: white;
    border-color: var(--accent);
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.main-grid {
    display: grid;
    grid-template-columns: 1fr 1.5fr;
    gap: 35px;
}

.score-card {
    background: #ffffff;
    padding: 30px;
    border-radius: 24px;
    box-shadow: 0 10px 20px rgba(0,0,0,0.03);
    text-align: center;
    border: 1px solid #f1f5f9;
}

.circular-progress {
    width: 150px;
    height: 150px;
    border-radius: 50%;
    background: conic-gradient(var(--accent) 0deg, #f1f5f9 0deg);
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 20px;
    position: relative;
    box-shadow: inset 0 0 15px rgba(0,0,0,0.05);
}

.circular-progress::before {
    content: "";
    position: absolute;
    width: 120px;
    height: 120px;
    background: white;
    border-radius: 50%;
}

#score-value {
    position: relative;
    font-size: 34px;
    font-weight: 700;
    color: var(--primary);
}

.info-card {
    padding: 22px;
    border-radius: 20px;
    margin-bottom: 20px;
    transition: transform 0.2s;
}

.info-card:hover { transform: translateY(-2px); }

.warning-card { background: #fff5f5; border-right: 6px solid var(--danger); }
.pros-card { background: #f0fff4; border-right: 6px solid var(--success); }

.doc-card {
    background: #f8fafc;
    padding: 25px;
    border-radius: 20px;
    margin-top: 25px;
    border: 1px dashed #cbd5e1;
}

.highlight-premium {
    background: #fef08a;
    padding: 2px 10px;
    border-radius: 6px;
    font-weight: 700;
    color: #854d0e;
}

.action-buttons {
    display: flex;
    gap: 20px;
    margin-top: 35px;
}

button.btn-copy, button.btn-print {
    flex: 1;
    padding: 16px;
    border: none;
    border-radius: 14px;
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    transition: 0.3s;
}

.btn-copy { background: var(--primary); color: white; }
.btn-copy:hover { background: #1e293b; box-shadow: 0 10px 20px rgba(15, 23, 42, 0.2); }

.btn-print { background: #e2e8f0; color: var(--primary); }
.btn-print:hover { background: #cbd5e1; }

/* RTL Logic for Urdu[cite: 3] */
[dir="rtl"] .main-grid { direction: rtl; }
[dir="rtl"] .lang-control { justify-content: flex-start; }