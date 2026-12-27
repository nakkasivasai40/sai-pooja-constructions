import os
import sqlite3
from datetime import datetime
from functools import wraps
from flask import Flask, g, jsonify, render_template, request, send_from_directory, session

app = Flask(__name__, template_folder="templates", static_folder="static")
app.secret_key = os.environ.get("SECRET_KEY", "sai-pooja-constructions-secret-v6")
DB_PATH = os.environ.get("DB_PATH", os.path.join(os.path.dirname(__file__), "sai_pooja.db"))

# Render Environment Variables నుండి Admin వివరాలు తీసుకోవడం
# (మీరు ADMIN_USER/ADMIN_PIN లేదా ADMIN_USERNAME/ADMIN_PASSWORD ఏది పెట్టినా పనిచేస్తుంది)
ENV_ADMIN_USER = (
    os.environ.get("ADMIN_USER")
    or os.environ.get("ADMIN_USERNAME")
    or "admin"
).strip().lower()

ENV_ADMIN_PIN = (
    os.environ.get("ADMIN_PIN")
    or os.environ.get("ADMIN_PASSWORD")
    or "1234"
).strip()

WORKER_TYPE_META = {
    "none": ("General User", "సాధారణ యూజర్", "", ""),
    "mason": ("Mason (Mestri)", "మేస్త్రీ", "Mestri (Mason)", "మేస్త్రీ"),
    "helpers": ("Helpers (Kulilu)", "కూలీలు", "Kulilu (Helpers)", "కూలీలు"),
    "centering": ("Centering", "సెంట్రింగ్", "Centering", "సెంట్రింగ్"),
    "electrician": ("Electrician", "ఎలక్ట్రీషియన్", "Electrician", "ఎలక్ట్రీషియన్"),
    "plumber": ("Plumber", "ప్లంబర్", "Plumber", "ప్లంబర్"),
}


def get_db():
    if "db" not in g:
        g.db = sqlite3.connect(DB_PATH)
        g.db.row_factory = sqlite3.Row
    return g.db


@app.teardown_appcontext
def close_db(exception=None):
    db = g.pop("db", None)
    if db is not None:
        db.close()


def init_db():
    conn = sqlite3.connect(DB_PATH)
    cur = conn.cursor()
    cur.executescript(
        """
        CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            username TEXT UNIQUE NOT NULL,
            pin TEXT NOT NULL,
            role TEXT NOT NULL CHECK(role IN ('admin', 'supervisor', 'client')),
            worker_type TEXT DEFAULT 'none',
            assigned_site_id TEXT DEFAULT ''
        );

        CREATE TABLE IF NOT EXISTS sites (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            owner TEXT DEFAULT '',
            address TEXT NOT NULL,
            budget REAL DEFAULT 0,
            client_billing REAL DEFAULT 0
        );

        CREATE TABLE IF NOT EXISTS workers (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            name_te TEXT DEFAULT '',
            role TEXT NOT NULL,
            role_te TEXT DEFAULT '',
            phone TEXT DEFAULT '',
            address TEXT NOT NULL,
            address_te TEXT DEFAULT ''
        );

        CREATE TABLE IF NOT EXISTS entries (
            id TEXT PRIMARY KEY,
            date TEXT NOT NULL,
            siteId TEXT NOT NULL,
            category TEXT NOT NULL,
            entryType TEXT NOT NULL DEFAULT 'expense',
            itemKey TEXT DEFAULT 'custom',
            itemLabel TEXT NOT NULL,
            workerId TEXT DEFAULT '',
            amount REAL NOT NULL,
            qty TEXT DEFAULT '',
            status TEXT NOT NULL DEFAULT 'paid',
            notes TEXT DEFAULT '',
            addedBy TEXT DEFAULT '',
            updatedBy TEXT DEFAULT '',
            updatedAt TEXT DEFAULT ''
        );

        CREATE TABLE IF NOT EXISTS attendance (
            id TEXT PRIMARY KEY,
            date TEXT NOT NULL,
            siteId TEXT NOT NULL,
            workerId TEXT NOT NULL,
            status TEXT NOT NULL CHECK(status IN ('present', 'half', 'absent', 'off')),
            wage REAL DEFAULT 0,
            notes TEXT DEFAULT '',
            updatedBy TEXT DEFAULT '',
            updatedAt TEXT DEFAULT '',
            UNIQUE(date, workerId)
        );

        CREATE TABLE IF NOT EXISTS activity_log (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            timestamp TEXT NOT NULL,
            username TEXT NOT NULL,
            action TEXT NOT NULL,
            details TEXT NOT NULL
        );
        """
    )

    ucols = [r[1] for r in cur.execute("PRAGMA table_info(users)").fetchall()]
    if "worker_type" not in ucols:
        cur.execute("ALTER TABLE users ADD COLUMN worker_type TEXT DEFAULT 'none'")
    if "assigned_site_id" not in ucols:
        cur.execute("ALTER TABLE users ADD COLUMN assigned_site_id TEXT DEFAULT ''")

    scols = [r[1] for r in cur.execute("PRAGMA table_info(sites)").fetchall()]
    if "client_billing" not in scols:
        cur.execute("ALTER TABLE sites ADD COLUMN client_billing REAL DEFAULT 0")

    ecols = [r[1] for r in cur.execute("PRAGMA table_info(entries)").fetchall()]
    if "entryType" not in ecols:
        cur.execute("ALTER TABLE entries ADD COLUMN entryType TEXT NOT NULL DEFAULT 'expense'")

    cur.execute("SELECT COUNT(*) FROM users")
    if cur.fetchone()[0] == 0:
        cur.executemany(
            """
            INSERT INTO users (id, name, username, pin, role, worker_type, assigned_site_id)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            """,
            [
                ("u-1", "Owner / Admin", ENV_ADMIN_USER, ENV_ADMIN_PIN, "admin", "none", ""),
                ("u-2", "Site Supervisor", "supervisor", "2222", "supervisor", "none", "site-1"),
                ("u-3", "Client Viewer", "client", "3333", "client", "none", "site-1"),
            ],
        )
    else:
        # Render లో Environment Variable మారిస్తే, అడ్మిన్ (u-1) లాగిన్ కూడా అప్‌డేట్ అవుతుంది
        cur.execute(
            "UPDATE users SET username = ?, pin = ? WHERE id = 'u-1'",
            (ENV_ADMIN_USER, ENV_ADMIN_PIN),
        )

    cur.execute("SELECT COUNT(*) FROM sites")
    if cur.fetchone()[0] == 0:
        cur.executemany(
            """
            INSERT INTO sites (id, name, owner, address, budget, client_billing)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            [
                ("site-1", "Srinivas Residence", "Srinivas Rao", "Perala Road, Chirala, AP", 1800000, 2100000),
                ("site-2", "Lakshmi Commercial", "Venkata Lakshmi", "Main Road, Ongole, AP", 3500000, 4000000),
            ],
        )

    cur.execute("SELECT COUNT(*) FROM workers")
    if cur.fetchone()[0] == 0:
        cur.executemany(
            """
            INSERT INTO workers (id, name, name_te, role, role_te, phone, address, address_te)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """,
            [
                ("w-1", "Ramesh Mestri", "రమేష్ మేస్త్రీ", "Mestri (Mason)", "మేస్త్రీ", "9848011223", "Chirala, Ramnagar", "చీరాల, రామ్ నగర్"),
                ("w-2", "Subba Rao Team", "సుబ్బారావు బృందం", "Kulilu (Helpers)", "కూలీలు", "9848022334", "Chirala, Perala", "చీరాల, పేరాల"),
                ("w-3", "Kiran Centering", "కిరణ్ సెంట్రింగ్", "Centering", "సెంట్రింగ్", "9848033445", "Vetapalem", "వేటపాలెం"),
                ("w-4", "Naresh Electrician", "నరేష్ ఎలక్ట్రీషియన్", "Electrician", "ఎలక్ట్రీషియన్", "9848044556", "Ongole", "ఒంగోలు"),
            ],
        )

    cur.execute("SELECT COUNT(*) FROM entries")
    if cur.fetchone()[0] == 0:
        today = datetime.now().strftime("%Y-%m-%d")
        now_str = datetime.now().strftime("%Y-%m-%d %H:%M")
        cur.executemany(
            """
            INSERT INTO entries (
                id, date, siteId, category, entryType, itemKey, itemLabel,
                workerId, amount, qty, status, notes, addedBy, updatedBy, updatedAt
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            [
                ("e-1", today, "site-1", "materials", "expense", "cement", "Cement 50 bags (UltraTech)", "", 18500, "50 bags", "paid", "Ground floor slab", ENV_ADMIN_USER, ENV_ADMIN_USER, now_str),
                ("e-2", today, "site-1", "labor", "expense", "mason", "Mestri Kuli (2 days)", "w-1", 2000, "2 days", "paid", "Brick work", "supervisor", "supervisor", now_str),
                ("e-3", today, "site-1", "other", "collection", "misc", "Client Advance Collection", "", 50000, "1st installment", "paid", "From Srinivas Rao", ENV_ADMIN_USER, ENV_ADMIN_USER, now_str),
                ("e-4", today, "site-2", "labor", "expense", "centering", "Centering Advance", "w-3", 10000, "Advance", "paid", "1st floor slab", ENV_ADMIN_USER, ENV_ADMIN_USER, now_str),
            ],
        )
        cur.execute(
            "INSERT INTO activity_log (timestamp, username, action, details) VALUES (?, ?, ?, ?)",
            (now_str, ENV_ADMIN_USER, "INIT", "Initial demo data loaded for Sai Pooja Constructions"),
        )

    conn.commit()
    conn.close()


def log_activity(db, username, action, details):
    now_str = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    db.execute(
        "INSERT INTO activity_log (timestamp, username, action, details) VALUES (?, ?, ?, ?)",
        (now_str, username, action, details),
    )


def require_auth(roles=None):
    def decorator(f):
        @wraps(f)
        def wrapped(*args, **kwargs):
            user = session.get("user")
            if not user:
                return jsonify({"error": "Not authenticated"}), 401
            if roles and user.get("role") not in roles:
                return jsonify({"error": "Forbidden"}), 403
            return f(*args, **kwargs)
        return wrapped
    return decorator


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/manifest.json")
def manifest():
    return send_from_directory(app.static_folder, "manifest.json")


@app.route("/sw.js")
def service_worker():
    return send_from_directory(app.static_folder, "sw.js")


# ---------- AUTH ----------
@app.route("/api/me")
def api_me():
    return jsonify({"user": session.get("user")})


@app.route("/api/login", methods=["POST"])
def api_login():
    data = request.get_json(force=True) or {}
    username = str(data.get("username", "")).strip().lower()
    pin = str(data.get("pin", "")).strip()
    db = get_db()
    row = db.execute(
        """
        SELECT id, name, username, role,
               COALESCE(worker_type, 'none') AS worker_type,
               COALESCE(assigned_site_id, '') AS assigned_site_id
        FROM users
        WHERE LOWER(username) = ? AND pin = ?
        """,
        (username, pin),
    ).fetchone()
    if not row:
        return jsonify({"error": "Invalid username or PIN"}), 401
    user = dict(row)
    session["user"] = user
    return jsonify({"user": user})


@app.route("/api/logout", methods=["POST"])
def api_logout():
    session.pop("user", None)
    return jsonify({"ok": True})


# ---------- FULL STATE (MULTI-PHONE LIVE SYNC) ----------
@app.route("/api/state")
@require_auth()
def api_state():
    db = get_db()
    user = session["user"]
    role = user["role"]
    assigned_site = (user.get("assigned_site_id") or "").strip()

    workers = [dict(r) for r in db.execute("SELECT * FROM workers").fetchall()]

    if role == "client" and assigned_site:
        sites = [dict(r) for r in db.execute("SELECT * FROM sites WHERE id = ?", (assigned_site,)).fetchall()]
        entries = [
            dict(r)
            for r in db.execute(
                "SELECT * FROM entries WHERE siteId = ? ORDER BY date DESC, updatedAt DESC",
                (assigned_site,),
            ).fetchall()
        ]
        attendance = []
        users = []
        activity = []
    elif role == "supervisor" and assigned_site:
        sites = [dict(r) for r in db.execute("SELECT * FROM sites WHERE id = ?", (assigned_site,)).fetchall()]
        entries = [
            dict(r)
            for r in db.execute(
                "SELECT * FROM entries WHERE siteId = ? ORDER BY date DESC, updatedAt DESC",
                (assigned_site,),
            ).fetchall()
        ]
        attendance = [
            dict(r)
            for r in db.execute(
                "SELECT * FROM attendance WHERE siteId = ? ORDER BY date DESC, updatedAt DESC",
                (assigned_site,),
            ).fetchall()
        ]
        users = []
        activity = []
    else:
        sites = [dict(r) for r in db.execute("SELECT * FROM sites").fetchall()]
        entries = [
            dict(r)
            for r in db.execute(
                "SELECT * FROM entries ORDER BY date DESC, updatedAt DESC"
            ).fetchall()
        ]
        attendance = [
            dict(r)
            for r in db.execute(
                "SELECT * FROM attendance ORDER BY date DESC, updatedAt DESC"
            ).fetchall()
        ]
        users = []
        activity = []
        if role == "admin":
            users = [
                dict(r)
                for r in db.execute(
                    """
                    SELECT id, name, username, pin, role,
                           COALESCE(worker_type, 'none') AS worker_type,
                           COALESCE(assigned_site_id, '') AS assigned_site_id
                    FROM users
                    """
                ).fetchall()
            ]
            activity = [
                dict(r)
                for r in db.execute(
                    "SELECT * FROM activity_log ORDER BY id DESC LIMIT 100"
                ).fetchall()
            ]

    return jsonify(
        {
            "sites": sites,
            "workers": workers,
            "entries": entries,
            "attendance": attendance,
            "users": users,
            "activity": activity,
        }
    )


# ---------- ENTRIES ----------
@app.route("/api/entries", methods=["POST"])
@require_auth(roles=["admin", "supervisor"])
def api_add_entry():
    d = request.get_json(force=True) or {}
    user = session["user"]
    db = get_db()
    eid = d.get("id") or f"e-{int(datetime.now().timestamp() * 1000)}"
    now_str = datetime.now().strftime("%Y-%m-%d %H:%M")
    entry_type = "collection" if d.get("entryType") == "collection" else "expense"
    site_id = d.get("siteId")
    if user["role"] == "supervisor" and user.get("assigned_site_id"):
        site_id = user["assigned_site_id"]

    db.execute(
        """
        INSERT INTO entries (
            id, date, siteId, category, entryType, itemKey, itemLabel,
            workerId, amount, qty, status, notes, addedBy, updatedBy, updatedAt
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        (
            eid,
            d.get("date"),
            site_id,
            d.get("category", "other"),
            entry_type,
            d.get("itemKey", "custom"),
            d.get("itemLabel", ""),
            d.get("workerId", ""),
            float(d.get("amount", 0)),
            d.get("qty", ""),
            d.get("status", "paid"),
            d.get("notes", ""),
            user["username"],
            user["username"],
            now_str,
        ),
    )
    log_activity(
        db,
        user["username"],
        "ADD_ENTRY",
        f"[{entry_type}] {d.get('itemLabel')} — ₹{d.get('amount')} ({d.get('status')})",
    )
    db.commit()
    return jsonify({"id": eid})


@app.route("/api/entries/<eid>", methods=["PUT"])
@require_auth(roles=["admin", "supervisor"])
def api_update_entry(eid):
    d = request.get_json(force=True) or {}
    user = session["user"]
    db = get_db()
    old = db.execute("SELECT * FROM entries WHERE id = ?", (eid,)).fetchone()
    if not old:
        return jsonify({"error": "Entry not found"}), 404
    now_str = datetime.now().strftime("%Y-%m-%d %H:%M")
    new_amount = float(d.get("amount", old["amount"]))
    new_status = d.get("status", old["status"])
    new_label = d.get("itemLabel", old["itemLabel"])
    new_type = d.get("entryType", old["entryType"])
    if new_type not in ("expense", "collection"):
        new_type = "expense"

    db.execute(
        """
        UPDATE entries
        SET date=?, siteId=?, category=?, entryType=?, itemKey=?, itemLabel=?,
            workerId=?, amount=?, qty=?, status=?, notes=?, updatedBy=?, updatedAt=?
        WHERE id=?
        """,
        (
            d.get("date", old["date"]),
            d.get("siteId", old["siteId"]),
            d.get("category", old["category"]),
            new_type,
            d.get("itemKey", old["itemKey"]),
            new_label,
            d.get("workerId", old["workerId"]),
            new_amount,
            d.get("qty", old["qty"]),
            new_status,
            d.get("notes", old["notes"]),
            user["username"],
            now_str,
            eid,
        ),
    )
    log_activity(
        db,
        user["username"],
        "EDIT_ENTRY",
        f"{new_label}: ₹{old['amount']}→₹{new_amount}, {old['status']}→{new_status}",
    )
    db.commit()
    return jsonify({"ok": True})


@app.route("/api/entries/<eid>", methods=["DELETE"])
@require_auth(roles=["admin", "supervisor"])
def api_delete_entry(eid):
    user = session["user"]
    db = get_db()
    old = db.execute("SELECT itemLabel, amount FROM entries WHERE id = ?", (eid,)).fetchone()
    if not old:
        return jsonify({"error": "Entry not found"}), 404
    db.execute("DELETE FROM entries WHERE id = ?", (eid,))
    log_activity(db, user["username"], "DELETE_ENTRY", f"{old['itemLabel']} — ₹{old['amount']}")
    db.commit()
    return jsonify({"ok": True})


# ---------- WORKERS ----------
@app.route("/api/workers", methods=["POST"])
@require_auth(roles=["admin", "supervisor"])
def api_add_worker():
    d = request.get_json(force=True) or {}
    user = session["user"]
    db = get_db()
    wid = f"w-{int(datetime.now().timestamp() * 1000)}"
    name = d.get("name", "").strip()
    role = d.get("role", "").strip()
    address = d.get("address", "").strip()
    db.execute(
        """
        INSERT INTO workers (id, name, name_te, role, role_te, phone, address, address_te)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """,
        (
            wid,
            name,
            d.get("name_te") or name,
            role,
            d.get("role_te") or role,
            d.get("phone", ""),
            address,
            d.get("address_te") or address,
        ),
    )
    log_activity(db, user["username"], "ADD_WORKER", f"Added worker: {name} ({role})")
    db.commit()
    return jsonify({"id": wid})


@app.route("/api/workers/<wid>", methods=["PUT"])
@require_auth(roles=["admin", "supervisor"])
def api_update_worker(wid):
    d = request.get_json(force=True) or {}
    user = session["user"]
    db = get_db()
    old = db.execute("SELECT * FROM workers WHERE id = ?", (wid,)).fetchone()
    if not old:
        return jsonify({"error": "Worker not found"}), 404
    name = d.get("name", old["name"]).strip()
    role = d.get("role", old["role"]).strip()
    address = d.get("address", old["address"]).strip()
    db.execute(
        """
        UPDATE workers
        SET name=?, name_te=?, role=?, role_te=?, phone=?, address=?, address_te=?
        WHERE id=?
        """,
        (
            name,
            d.get("name_te", old["name_te"]).strip() or name,
            role,
            d.get("role_te", old["role_te"]).strip() or role,
            d.get("phone", old["phone"]).strip(),
            address,
            d.get("address_te", old["address_te"]).strip() or address,
            wid,
        ),
    )
    log_activity(db, user["username"], "EDIT_WORKER", f"Updated worker: {name} ({role})")
    db.commit()
    return jsonify({"ok": True})


@app.route("/api/workers/<wid>/mark-paid", methods=["POST"])
@require_auth(roles=["admin", "supervisor"])
def api_mark_worker_paid(wid):
    user = session["user"]
    db = get_db()
    now_str = datetime.now().strftime("%Y-%m-%d %H:%M")
    db.execute(
        "UPDATE entries SET status='paid', updatedBy=?, updatedAt=? WHERE workerId=?",
        (user["username"], now_str, wid),
    )
    w = db.execute("SELECT name FROM workers WHERE id = ?", (wid,)).fetchone()
    log_activity(db, user["username"], "MARK_ALL_PAID", f"Marked all entries paid for {w['name'] if w else wid}")
    db.commit()
    return jsonify({"ok": True})


# ---------- ATTENDANCE ----------
@app.route("/api/attendance", methods=["POST"])
@require_auth(roles=["admin", "supervisor"])
def api_save_attendance():
    d = request.get_json(force=True) or {}
    user = session["user"]
    db = get_db()
    att_id = str(d.get("id", "")).strip()
    date_val = str(d.get("date", "")).strip()
    site_id = str(d.get("siteId", "")).strip()
    worker_id = str(d.get("workerId", "")).strip()
    status = str(d.get("status", "present")).strip().lower()
    if status not in ("present", "half", "absent", "off"):
        status = "present"
    wage = 0.0 if status == "off" else float(d.get("wage") or 0)
    notes = str(d.get("notes", "")).strip()
    now_str = datetime.now().strftime("%Y-%m-%d %H:%M")

    existing = None
    if att_id:
        existing = db.execute("SELECT id FROM attendance WHERE id = ?", (att_id,)).fetchone()
    if not existing:
        existing = db.execute(
            "SELECT id FROM attendance WHERE date = ? AND workerId = ?",
            (date_val, worker_id),
        ).fetchone()

    if existing:
        aid = existing["id"]
        db.execute(
            """
            UPDATE attendance
            SET date=?, siteId=?, workerId=?, status=?, wage=?, notes=?, updatedBy=?, updatedAt=?
            WHERE id=?
            """,
            (date_val, site_id, worker_id, status, wage, notes, user["username"], now_str, aid),
        )
    else:
        aid = f"att-{int(datetime.now().timestamp() * 1000)}"
        db.execute(
            """
            INSERT INTO attendance (id, date, siteId, workerId, status, wage, notes, updatedBy, updatedAt)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (aid, date_val, site_id, worker_id, status, wage, notes, user["username"], now_str),
        )

    w = db.execute("SELECT name FROM workers WHERE id = ?", (worker_id,)).fetchone()
    s = db.execute("SELECT name FROM sites WHERE id = ?", (site_id,)).fetchone()
    log_activity(
        db,
        user["username"],
        "ATTENDANCE",
        f"{date_val} • {w['name'] if w else worker_id} @ {s['name'] if s else site_id}: {status.upper()} (₹{wage})",
    )
    db.commit()
    return jsonify({"id": aid})


# ---------- SITES ----------
@app.route("/api/sites", methods=["POST"])
@require_auth(roles=["admin"])
def api_add_site():
    d = request.get_json(force=True) or {}
    user = session["user"]
    db = get_db()
    sid = f"site-{int(datetime.now().timestamp() * 1000)}"
    budget = float(d.get("budget") or 0)
    billing = float(d.get("client_billing") or budget)
    db.execute(
        """
        INSERT INTO sites (id, name, owner, address, budget, client_billing)
        VALUES (?, ?, ?, ?, ?, ?)
        """,
        (
            sid,
            d.get("name", "").strip(),
            d.get("owner", "").strip(),
            d.get("address", "").strip(),
            budget,
            billing,
        ),
    )
    log_activity(db, user["username"], "ADD_SITE", f"Added site: {d.get('name')}")
    db.commit()
    return jsonify({"id": sid})


# ---------- USERS (ADMIN ONLY) ----------
@app.route("/api/users", methods=["POST"])
@require_auth(roles=["admin"])
def api_add_user():
    d = request.get_json(force=True) or {}
    user = session["user"]
    db = get_db()
    username = d.get("username", "").strip().lower()
    if db.execute("SELECT 1 FROM users WHERE LOWER(username) = ?", (username,)).fetchone():
        return jsonify({"error": "Username already exists"}), 400
    uid = f"u-{int(datetime.now().timestamp() * 1000)}"
    full_name = d.get("name", "").strip()
    role = d.get("role", "client")
    if role not in ("admin", "supervisor", "client"):
        role = "client"
    worker_type = d.get("worker_type", "none")
    if worker_type not in WORKER_TYPE_META:
        worker_type = "none"
    assigned_site_id = str(d.get("assigned_site_id", "")).strip()

    db.execute(
        """
        INSERT INTO users (id, name, username, pin, role, worker_type, assigned_site_id)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        """,
        (
            uid,
            full_name,
            username,
            str(d.get("pin", "")).strip(),
            role,
            worker_type,
            assigned_site_id,
        ),
    )

    if worker_type != "none" and bool(d.get("sync_worker", True)):
        _, _, role_en, role_te = WORKER_TYPE_META[worker_type]
        wid = f"w-{int(datetime.now().timestamp() * 1000)}"
        db.execute(
            """
            INSERT INTO workers (id, name, name_te, role, role_te, phone, address, address_te)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (wid, full_name, full_name, role_en, role_te, "", "Site", "సైట్"),
        )

    log_activity(
        db,
        user["username"],
        "ADD_USER",
        f"Created user @{username} ({role}, site={assigned_site_id or 'all'})",
    )
    db.commit()
    return jsonify({"id": uid})


@app.route("/api/users/<uid>", methods=["DELETE"])
@require_auth(roles=["admin"])
def api_delete_user(uid):
    user = session["user"]
    if uid == user["id"]:
        return jsonify({"error": "Cannot delete yourself"}), 400
    db = get_db()
    old = db.execute("SELECT username FROM users WHERE id = ?", (uid,)).fetchone()
    db.execute("DELETE FROM users WHERE id = ?", (uid,))
    if old:
        log_activity(db, user["username"], "DELETE_USER", f"Deleted user @{old['username']}")
    db.commit()
    return jsonify({"ok": True})


# ---------- EXCEL BULK IMPORT (ADMIN ONLY) ----------
@app.route("/api/import-all", methods=["POST"])
@require_auth(roles=["admin"])
def api_import_all():
    d = request.get_json(force=True) or {}
    user = session["user"]
    db = get_db()
    now_str = datetime.now().strftime("%Y-%m-%d %H:%M")

    if d.get("sites"):
        for s in d["sites"]:
            budget = float(s.get("budget") or 0)
            billing = float(s.get("client_billing") or budget)
            db.execute(
                """
                INSERT OR REPLACE INTO sites (id, name, owner, address, budget, client_billing)
                VALUES (?, ?, ?, ?, ?, ?)
                """,
                (s["id"], s["name"], s.get("owner", ""), s.get("address", ""), budget, billing),
            )
    if d.get("workers"):
        for w in d["workers"]:
            db.execute(
                """
                INSERT OR REPLACE INTO workers (id, name, name_te, role, role_te, phone, address, address_te)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    w["id"],
                    w["name"],
                    w.get("name_te", w["name"]),
                    w.get("role", ""),
                    w.get("role_te", w.get("role", "")),
                    w.get("phone", ""),
                    w.get("address", ""),
                    w.get("address_te", w.get("address", "")),
                ),
            )
    if d.get("entries"):
        for e in d["entries"]:
            etype = "collection" if e.get("entryType") == "collection" else "expense"
            db.execute(
                """
                INSERT OR REPLACE INTO entries (
                    id, date, siteId, category, entryType, itemKey, itemLabel,
                    workerId, amount, qty, status, notes, addedBy, updatedBy, updatedAt
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    e["id"],
                    e["date"],
                    e["siteId"],
                    e.get("category", "other"),
                    etype,
                    e.get("itemKey", "custom"),
                    e["itemLabel"],
                    e.get("workerId", ""),
                    float(e.get("amount") or 0),
                    e.get("qty", ""),
                    e.get("status", "paid"),
                    e.get("notes", ""),
                    e.get("addedBy", user["username"]),
                    user["username"],
                    now_str,
                ),
            )
    log_activity(db, user["username"], "EXCEL_IMPORT", "Imported master Excel workbook into live database")
    db.commit()
    return jsonify({"ok": True})


init_db()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)), debug=True)
