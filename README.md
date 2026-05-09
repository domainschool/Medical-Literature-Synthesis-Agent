# 🧬 Medical Literature Synthesis Agent

### **Reducing "Time-to-Insight" for Medical Affairs and R&D by transforming the clinical "Information Blizzard" into structured, actionable intelligence.**

[![Tech Stack](https://img.shields.io/badge/Stack-React%20%7C%20TypeScript%20%7C%20Tailwind-blue)](https://github.com/domainschool/Medical-Literature-Synthesis-Agent)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-brightgreen.svg)](CONTRIBUTING.md)
[![Live Demo](https://img.shields.io/badge/Live-Demo-orange)](https://domainschool.github.io/Medical-Literature-Synthesis-Agent/)

---

## 📸 Product Preview

![Dashboard Overview](https://placehold.co/1200x600/0b1120/ffffff?text=Medical+Synthesis+Dashboard+Preview)
*The Agentic UI featuring real-time "Thought Trace" and Clinical Evidence Synthesis.*

---

## 🏢 The Business Problem: "The Information Blizzard"

In the pharmaceutical and clinical world, **Evidence-Based Medicine (EBM)** is the gold standard. However, Medical Affairs and R&D teams are currently drowning in data.

*   **The Volume:** Over **1 million papers** are added to PubMed annually.
*   **The Pain Point:** A scientist or Medical Science Liaison (MSL) cannot realistically maintain a real-time pulse on every breakthrough.
*   **The Cost:** This creates a **"Knowledge Gap"** where life-saving data exists in unstructured text but isn't yet applied, leading to **margin erosion** in R&D timelines and delayed go-to-market strategies.

---

## 🚀 Core Features

### 1. **Automated Synthesis Engine (LLM-Powered)**
Unlike generic summarizers, this agent performs **High-Fidelity Entity Extraction**. It specifically targets Efficacy Results (p-values, cohort improvements) and Safety Signals (Adverse Events, Contraindications).

### 2. **Agentic "Thought Trace" UI**
To eliminate the "Black Box" skepticism of senior stakeholders (VPs of R&D, Medical Directors), the UI displays a real-time logical trace of the AI's "Mental Model" as it queries, extracts, and synthesizes.

### 3. **Europe PMC Integration**
Directly interfaces with the **Europe PMC API**, the gold standard for life science literature, ensuring that the synthesis is grounded in peer-reviewed, real-world data.

### 4. **Bloomberg-Style Dashboard**
A premium, high-density interface designed for rapid scanning of therapeutic landscapes, optimized for professionals who need precision over decoration.

---

## 🧠 Domain Logic & Industry Rules

The system is built on specific **Evidence-Based Medicine (EBM)** principles. The synthesis isn't just "text reduction"—it follows a strict domain-driven heuristic:

*   **The Safety Pillar (Extraction Heuristic):** Prioritizes **Pharmacokinetic (PK)** signals, **Contraindications**, and **Grade 3/4 Adverse Events (AEs)**.
*   **The Innovation Pillar (Efficacy Logic):** Focuses on **Primary Outcomes** and **Statistical Significance (p < 0.05)**. If a paper lacks statistical power, the agent flags it as "Low Confidence."
*   **Relevance Filtering:** The agent is tuned to distinguish between "Methodology" noise and "Clinical Outcome" signal, reducing "Time-to-Insight" from **4 hours of reading to 4 minutes of review**.

---

## 🛠 Tech Stack & Architecture

### **The Stack**
*   **Frontend:** React 18, TypeScript, Tailwind CSS
*   **Animations:** Framer Motion (for fluid, "living" UI transitions)
*   **AI Engine:** Google Gemini 1.5 Flash (for rapid clinical synthesis)
*   **API:** Europe PMC REST API
*   **Build Tool:** Vite

### **Data Flow Architecture**
1.  **Input:** User enters a therapeutic topic (e.g., "mRNA vaccines in Oncology").
2.  **Acquisition:** The app triggers a multi-threaded fetch to the Europe PMC API.
3.  **Thought Trace:** The UI reflects the state machine transition from `Searching` -> `Extracting` -> `Analyzing`.
4.  **Synthesis:** The LLM receives raw abstract data and applies the **Domain Extraction Heuristic**.
5.  **Output:** A structured JSON object is rendered into a high-fidelity Clinical Synthesis Report.

---

## ⚡ Getting Started

### **Prerequisites**
- Node.js (v18+)
- **pnpm** (Recommended)

### **Installation**

1. **Clone the repository:**
   ```bash
   git clone https://github.com/domainschool/Medical-Literature-Synthesis-Agent.git
   cd medical-synthesis-agent
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Environment Setup:**
   Create a `.env` file in the root or copy the example:
   ```bash
   cp .env.example .env
   ```
   Add your **Google Gemini API Key** to `VITE_GEMINI_API_KEY`. Get one at [AI Studio](https://aistudio.google.com/).

4. **Run Development Server:**
   ```bash
   pnpm dev
   ```

---

## 🗺 Future Roadmap

- [ ] **AI-Forecasting:** Predicting Phase III trial outcomes based on synthesized Phase II data.
- [ ] **Automated Regulatory Benchmarking:** Cross-referencing findings against FDA/EMA clinical guidelines.
- [ ] **Multi-Source Orchestration:** Integrating ClinicalTrials.gov and proprietary internal datasets.
- [ ] **Export to MSL Slide Decks:** One-click generation of stakeholder-ready presentations.


## 🏛 Built with the Domain School Framework

**This project was developed as part of a mission to bridge the gap between technical execution and industry domain knowledge. We build software that solves real-world business problems.**


**[Follow Domain School for more hands-on, industry-aligned projects →](https://github.com/domainschool)**


