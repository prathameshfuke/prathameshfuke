<div align="center">

<img src="globe.svg" alt="Prathamesh Fuke, AI Engineer, LLM and Agent Systems, Full Stack" width="100%"/>

**AI Engineer · LLM and Agent Systems · Full Stack · Pune, India**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/prathamesh-fuke-094642282)
[![Email](https://img.shields.io/badge/Email-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:prathameshfuke@icloud.com)
[![Portfolio](https://img.shields.io/badge/Portfolio-000000?style=for-the-badge&logo=netlify&logoColor=white)](https://prathameshfukeresume.netlify.app)
[![Codeforces](https://img.shields.io/badge/Codeforces_Specialist-1F8ACB?style=for-the-badge&logo=codeforces&logoColor=white)](https://codeforces.com/profile/shuracodes)

![Terminal](output.gif)

</div>

---

## About

Final year B.E. student in Electronics and Telecommunication (Honours in Data Science) in Pune, CGPA 9.56/10, Rank 1 for two consecutive academic years. I build agentic AI systems, hybrid RAG pipelines and full stack products, and most of what is listed below is deployed and live. Amazon ML Summer School 2026 trainee (selected from 1.34L+ applicants).

---

## Experience

**Full Stack Developer Intern, VenXR** `Pune`
Built an internal product analytics platform: a Python and PostgreSQL backend service with a React and TypeScript admin dashboard, verified against independent queries. Also working on governance and quality-control features for an AI ad-management assistant.

**Forward Deployed Engineer, Nelviq** `Aug 2025 - Sep 2026 · Pune`
Shipped and deployed two AI products for high-stakes settings: [AgeWell](https://agewell-pi.vercel.app), an IoT and LLM eldercare platform with a Government of India patent application, and SAHA, an agentic meeting intelligence platform with multilingual ASR on multi-GPU inference.

**Generative AI Engineer Intern, AIGenity** (formerly Datasmith AI) `Feb 2026 - Jun 2026 · Pune`
Architected a hybrid RAG pipeline (BM25 + FAISS via LangChain) for government tender PDFs, cutting review time from 4+ hours to under 3 minutes with GGUF-quantized LLaMA on CPU. Built multi-turn LangGraph agents served through FastAPI, PostgreSQL and Redis, evaluated with RAGAS.

**AI/ML Intern, Infosys Springboard** `Oct 2025 - Dec 2025 · Remote`
Team Lead of 5. Built [ScoreSight](https://scoresight.streamlit.app), an EPL outcome predictor reaching 97.2% accuracy and R² = 0.977, with SHAP interpretability and MLflow-tracked experiments.

**Agentic AI Intern, Multiverz** `Nov 2025 - Dec 2025 · Remote`
Designed AgentBoard, a 4-agent advisory platform on LangGraph and CrewAI for a Sri Lankan listed company, delivering board-ready insights in under 30 minutes.

**Developer Advocate, Research and Evaluation, Kombai** `Jan 2026 - Feb 2026 · Remote`
Evaluated an AI-to-frontend code agent across 100+ test cases and documented three failure categories with adversarial prompt suites.

---

## Featured Projects

| Project | What it is | Links |
|---|---|---|
| **nash** | Game-theory dev team for Claude Code. Parallel agents compete instead of herding: `decide`, `review`, `debug`, `test`, `loop`. In my dev runs, plain fan-out gave 1 distinct approach out of 5 agents versus 5 out of 5 with nash, and a weak test suite went from 38% to 100% mutation score. | [GitHub](https://github.com/prathameshfuke/nash) |
| **Smriti** | Offline-first PWA for dementia patients and caregivers (Smart India Hackathon SIH26003). "Ask Smriti" AI companion grounded in a patient Memory Bank, 15 cognitive games, 7 languages, Bhashini speech, Web Push. Next.js, TypeScript, Supabase, Groq. | [Live](https://smritimemory.vercel.app) · [GitHub](https://github.com/prathameshfuke/smriti) |
| **ARGUS** | Graph-based merchant fraud collusion detection. IDF-weighted multigraph, Louvain communities, 6-factor score, 93.9% precision at balanced triage on 50,000 synthetic accounts, React and Cytoscape.js analyst workstation, 28 tests. | [Live](https://argus-ten-topaz.vercel.app) · [GitHub](https://github.com/prathameshfuke/argus) |
| **AgeWell** | Eldercare platform: ESP32 vitals over MQTT with Kalman filtering (40% less noise), prescription OCR, LLM health assistant, emergency alerts. Patent application filed, top 300 of 3,000+ at VibeCon 2026. | [Live](https://agewell-pi.vercel.app) · [GitHub](https://github.com/prathameshfuke/agewell) |
| **ScoreSight** | EPL match and season prediction with 54 leakage-safe features, LightGBM and XGBoost ensemble. | [Live](https://scoresight.streamlit.app) · [GitHub](https://github.com/prathameshfuke/scoresight) |
| **TenderExtractPro** | Production hybrid RAG for government tenders, 85 to 90% extraction accuracy over 50+ PDF types, zero-GPU inference. | [GitHub](https://github.com/prathameshfuke/TenderExtractPro) |
| **ContextWeave** | Local-first persistent memory layer for AI coding agents: SQLite, FTS5 and sqlite-vec hybrid search, 15 MCP tools via FastMCP. | [GitHub](https://github.com/prathameshfuke/contextweave) |
| **L-EXEC** | Execution-aware PyTorch loss for limit order book prediction: Sharpe 1.87 vs 1.24 baseline, +1.8% PnL (p < 0.001). Paper in preparation. | [GitHub](https://github.com/prathameshfuke/quantres) |
| **HealthSentinel** | BERT + LoRA medical NER at 95% precision, React Native app. SIH 2025 semi-finalist, 2nd of 120 teams in the internal round. | [GitHub](https://github.com/prathameshfuke/healthsentinel) · [Demo](https://youtu.be/JUrta4EyUmA) |
| **GyanBit** | DIY 8-bit STEM game console on RP2040 with a custom JS runtime in 264KB RAM. Judges' Choice Special Award, HackSprint v7.0. | |

---

## Open Source

Bug fixes and docs in scientific Python and AI tooling, including Google Summer of Code organizations (Mesa, DIPY, Accord Project). Bug fixes come with a reproduction and, where it applies, a regression test.

**Merged**

| Project | Contribution |
|---|---|
| [ChunkHound](https://github.com/chunkhound/chunkhound) | [#590](https://github.com/chunkhound/chunkhound/pull/590) Count DuckDB overflow blocks when measuring database fragmentation |
| [ChunkHound](https://github.com/chunkhound/chunkhound) | [#591](https://github.com/chunkhound/chunkhound/pull/591) Hover tooltips for the site's navigation icons |
| [DIPY](https://github.com/dipy/dipy) | [#3793](https://github.com/dipy/dipy/pull/3793) Documentation for the PAM5 file format |
| [DIPY](https://github.com/dipy/dipy) | [#3800](https://github.com/dipy/dipy/pull/3800) Tutorial for saving and loading QuickBundles clustering results |

**In review**

| Project | Contribution |
|---|---|
| [Mesa](https://github.com/mesa/mesa) | [#4286](https://github.com/mesa/mesa/pull/4286) Schelling example crashed on its first step when the density slider was at its maximum |
| [Mesa Examples](https://github.com/mesa/mesa-examples) | [#511](https://github.com/mesa/mesa-examples/pull/511) Warehouse robots drifted to shelf height on a 3D grid and collided, crashing about 6 in 10 runs |
| [Mesa Examples](https://github.com/mesa/mesa-examples) | [#512](https://github.com/mesa/mesa-examples/pull/512) Warehouse robots never reached the loading dock; all 23,708 deliveries across 300 simulated runs now end at the dock |
| [ChunkHound](https://github.com/chunkhound/chunkhound) | [#600](https://github.com/chunkhound/chunkhound/pull/600) Clear import error when a source checkout shadows the installed native wheel |
| [Accord Project](https://github.com/accordproject/template-playground) | [#1183](https://github.com/accordproject/template-playground/pull/1183) Stop reporting request/response types as missing when the model has errors |
| [Accord Project](https://github.com/accordproject/template-playground) | [#1185](https://github.com/accordproject/template-playground/pull/1185) Hide the `trigger()` link for a message that was never sent |

**Issues reported:** [FURY #1139](https://github.com/fury-gl/fury/issues/1139), Sphinx docs build crashed on Windows because of a missing file encoding in `apigen.py`

---

## Tech Stack

**Languages:** Python, JavaScript, TypeScript, SQL
**AI and LLMs:** PyTorch, LangChain, LangGraph, CrewAI, FAISS, RAGAS, MCP (FastMCP), HuggingFace, LoRA/PEFT, GGUF, scikit-learn, XGBoost, LightGBM, SHAP, MLflow
**Backend and Data:** FastAPI, Flask, Next.js, PostgreSQL, Supabase, Firebase, Redis, SQLite
**Frontend:** React, React Native, Tailwind CSS
**Cloud and DevOps:** GCP (47 badges), Vertex AI, Docker, Git, Linux, Vercel

---

## Achievements

- Amazon ML Summer School 2026, selected from 1.34L+ applicants
- Judges' Choice Special Award, HackSprint v7.0 (120+ teams)
- Codeforces Specialist, [shuracodes](https://codeforces.com/profile/shuracodes)
- Smart India Hackathon 2025 semi-finalist, 2nd of 120 teams (internal round)
- Anthropic: [Introduction to Model Context Protocol](https://verify.skilljar.com/c/65opg2ksk5qv) · [AI Fluency Framework and Foundations](https://verify.skilljar.com/c/9gf2un6427s6)
- Claude Academy: [Model Context Protocol, Advanced topics](https://academy.claude.com/verify/a830d2f6543f1dc97cf510c8eb246174) · [Building effective human-agent teams](https://academy.claude.com/verify/dfc0a08aa56b61fcf32258c119835203)
- Oracle Cloud AI Foundations · [Google Cloud, 47 badges](https://www.skills.google/public_profiles/51593f1b-e3d7-4e4d-bdea-9322678914bd) · [Infosys Springboard, 15 certifications](https://drive.google.com/drive/folders/1m69-YSqE7vyTFA5rc79EsYIw5WBF8sUU?usp=sharing)

---

## Contributions in 3D

<div align="center">

<img src="profile-3d-contrib/profile-night-view.svg" alt="3D contribution calendar" width="100%"/>

</div>

---

<div align="center">

[![Streak](https://streak-stats.demolab.com?user=prathameshfuke&theme=github-dark-blue&hide_border=true)](https://git.io/streak-stats)

`prathameshfuke@icloud.com` · Pune, India · Open to AI/ML internships and full-time roles

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0d1117,50:1f6feb,100:0d1117&height=100&section=footer" width="100%"/>

</div>
