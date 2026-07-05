import db from '../db';

export function feedbackAgent(eventId: number, action: 'accepted' | 'dismissed' | 'ignored') {
  try {
    // Record the trace
    const insertTrace = db.prepare(`
      INSERT INTO agent_traces (eventId, agentName, decision, reason) 
      VALUES (?, ?, ?, ?)
    `);
    insertTrace.run(eventId, 'Feedback Agent', action, `Customer ${action} the nudge`);

    // Update engagement score metric
    const latestScoreQuery = db.prepare(`
      SELECT value FROM metrics 
      WHERE type = 'engagement_score' 
      ORDER BY timestamp DESC LIMIT 1
    `);
    const latestScore = latestScoreQuery.get() as { value: number } | undefined;
    
    let currentScore = latestScore ? latestScore.value : 50;

    if (action === 'accepted') {
        currentScore = Math.min(100, currentScore + 5);
        // Also update funnel
        db.prepare(`UPDATE metrics SET value = value + 1 WHERE type = 'funnel_engagement'`).run();
    } else if (action === 'dismissed') {
        currentScore = Math.max(0, currentScore - 2);
    }

    db.prepare(`INSERT INTO metrics (type, value) VALUES (?, ?)`).run('engagement_score', currentScore);
    
    return currentScore;
  } catch (err) {
    console.error('Feedback Agent error:', err);
    return null;
  }
}
