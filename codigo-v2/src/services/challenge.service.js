async function incrementChallengeProgress(client, userId, targetType, amount = 1) {
  const now = new Date();
  const challenges = await client.challenge.findMany({ where: { active: true, targetType, startDate: { lte: now }, endDate: { gte: now } } });
  for (const challenge of challenges) {
    const current = await client.userChallenge.findUnique({ where: { userId_challengeId: { userId, challengeId: challenge.id } } });
    const progress = (current?.progress || 0) + amount;
    const completed = progress >= challenge.targetCount;
    if (current) await client.userChallenge.update({ where: { id: current.id }, data: { progress, completed: current.completed || completed, completedAt: completed && !current.completed ? now : current.completedAt } });
    else await client.userChallenge.create({ data: { userId, challengeId: challenge.id, progress, completed, completedAt: completed ? now : null } });
  }
}

module.exports = { incrementChallengeProgress };
