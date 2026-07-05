import Database from 'better-sqlite3';
import path from 'path';

// Store DB in the root of the project so it persists
const dbPath = path.resolve(process.cwd(), 'sarathi.sqlite');

const db = new Database(dbPath, { verbose: console.log });

// Initialize database schema
export function initDB() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS playbooks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      triggerCondition TEXT NOT NULL,
      targetProduct TEXT NOT NULL,
      channel TEXT NOT NULL,
      messageTemplate TEXT NOT NULL,
      isActive BOOLEAN DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customerId TEXT NOT NULL,
      eventType TEXT NOT NULL,
      description TEXT NOT NULL,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      status TEXT DEFAULT 'pending'
    );

    CREATE TABLE IF NOT EXISTS agent_traces (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      eventId INTEGER,
      agentName TEXT NOT NULL,
      decision TEXT NOT NULL,
      reason TEXT,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS metrics (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL, -- e.g., 'acquisition', 'onboarding', 'engagement'
      value INTEGER NOT NULL,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Seed default playbooks if none exist
  const count = db.prepare('SELECT COUNT(*) as count FROM playbooks').get() as { count: number };
  if (count.count === 0) {
    const insert = db.prepare('INSERT INTO playbooks (triggerCondition, targetProduct, channel, messageTemplate) VALUES (?, ?, ?, ?)');
    insert.run('salary_hike_>20%', 'Wealth Management / FD', 'In-App Nudge', 'Congratulations on the hike! Grow your new surplus with our premium FD.');
    insert.run('home_purchase', 'Home Loan Top-Up / Insurance', 'WhatsApp', 'Secure your new home with SBI Home Insurance.');
    insert.run('childbirth', 'Sukanya Samriddhi / Child Education Plan', 'Email', "Plan for your child's bright future today.");
  }

  // Seed some metrics if none exist
  const metricsCount = db.prepare('SELECT COUNT(*) as count FROM metrics').get() as { count: number };
  if (metricsCount.count === 0) {
    const insertMetric = db.prepare('INSERT INTO metrics (type, value) VALUES (?, ?)');
    insertMetric.run('engagement_score', 65);
    insertMetric.run('engagement_score', 70);
    insertMetric.run('engagement_score', 78);
    insertMetric.run('funnel_acquisition', 1200);
    insertMetric.run('funnel_onboarding', 800);
    insertMetric.run('funnel_engagement', 450);
  }
}

// Call initDB immediately when module loads
initDB();

export default db;
