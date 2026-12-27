# Sai Pooja Constructions — v5 (Live Multi-Phone Sync + PWA)

Full-stack **Python (Flask + SQLite)** + **HTML / CSS / JS** web & mobile app (PWA) with:
- Exact clean painted-house login screen (`static/house.jpg`) with zero demo credentials shown.
- Real-time multi-phone sync across different logins (`Admin`, `Supervisor`, `Client`).
- Admin **Activity Log** showing who added, edited, or deleted entries and when.
- Bilingual **తెలుగు | EN** toggle (including Worker names, roles, and addresses).
- Excel (`.xlsx`) backup export and live DB import.

## Default Login Accounts
- **Admin:** `admin` / `1234`
- **Supervisor:** `supervisor` / `2222`
- **Client (Read-only):** `client` / `3333`

## Run Locally
```powershell
pip install -r requirements.txt
python app.py
```
Open `http://localhost:5000` in your browser.

## Deploy on Render (Free Web Service)
- Build Command: `pip install -r requirements.txt`
- Start Command: `gunicorn app:app`
