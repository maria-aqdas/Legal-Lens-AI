# ⚖️ Legal Lens AI

An AI-powered legal document analysis and bilingual insight tool designed to simplify complex legal agreements, detect hidden clauses, and provide clear summaries in both English and Urdu.               

---                                                   
                    
## 🚀 Project Overview                    

Legal Lens AI is built to bridge the gap between complex legalese and everyday understanding. The application allows users to review legal documents seamlessly with a dynamic, glassmorphism-styled UI. It evaluates document terms and provides a structural breakdown, including risk levels, key strengths, and critical warnings.

### Key Features:
- 🌍 **Bilingual Support:** Smooth toggle between English and Urdu with custom font adjustments (`Noto Nastaliq Urdu`).
- 📊 **Animated Fairness Score:** An interactive circular progress indicator showing a calculated demo score of 65%.
- 🚫 **Risk Mitigation:** Clear visual distinction between critical warnings (e.g., hidden charges, auto-renewal) and key strengths.
- 📋 **Utility Controls:** One-click clipboard copy for report extraction and formatted browser printing setup.

---

## 📂 Repository Structure

The project layout is structured as follows:
- `app.py` — The core Python script leveraging Gradio to serve the web interface.
- `index.html` — The structured layout containing the core dashboard grid and interactive buttons.
- `style.css` — Custom styling parameters including theme variables, glassmorphism designs, and Urdu RTL support.
- `script.js` — The logic layer driving language translations, state changes, and progress animations.
- `agent_logic.py` — An AI simulation architecture showcasing intent understanding and ranked matchmaking flow.

---

## 🛠️ Built With

- **Backend Framework:** Gradio (Python)
- **Frontend Core:** HTML5, CSS3, JavaScript (ES6)
- **Design & Icons:** Font Awesome, Google Fonts (`Poppins`, `Noto Nastaliq Urdu`)

---

## 📈 Future Enhancements

- Integrating an LLM backbone to parse actual PDFs in real-time.
- Expanding the AI orchestrator layer (`agent_logic.py`) to connect with multi-agent legal advisors.
