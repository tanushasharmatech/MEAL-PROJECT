import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const statsPath = path.join(process.cwd(), 'data_science', 'meal_stats.json');
    const predictionsPath = path.join(process.cwd(), 'data_science', 'predictions.json');
    // Read static stats
    let stats = null;
    let predictions = null;
    let feedback = null;

    if (fs.existsSync(statsPath)) {
      stats = JSON.parse(fs.readFileSync(statsPath, 'utf8'));
    }

    if (fs.existsSync(predictionsPath)) {
      predictions = JSON.parse(fs.readFileSync(predictionsPath, 'utf8'));
    }

    // Dynamic Feedback Analysis from Database
    const reviews = await prisma.review.findMany({
      orderBy: { createdAt: 'desc' },
    });

    if (reviews.length > 0) {
      let posCount = 0;
      let negCount = 0;
      let neuCount = 0;

      const issuesMap: Record<string, number> = {
        "Too Spicy": 0,
        "Late Delivery": 0,
        "Cold Food": 0,
        "Small Portions": 0,
        "Too Salty": 0
      };

      reviews.forEach(review => {
        if (review.sentiment === 'Positive') posCount++;
        else if (review.sentiment === 'Negative') negCount++;
        else neuCount++;

        const lowerContent = review.content.toLowerCase();
        if (lowerContent.includes('spicy') || lowerContent.includes('hot')) issuesMap["Too Spicy"]++;
        if (lowerContent.includes('late') || lowerContent.includes('delay')) issuesMap["Late Delivery"]++;
        if (lowerContent.includes('cold') || lowerContent.includes('frozen')) issuesMap["Cold Food"]++;
        if (lowerContent.includes('small') || lowerContent.includes('portion')) issuesMap["Small Portions"]++;
        if (lowerContent.includes('salt')) issuesMap["Too Salty"]++;
      });

      feedback = {
        sentiment: [
          { name: "Positive", value: posCount },
          { name: "Negative", value: negCount },
          { name: "Neutral", value: neuCount }
        ].filter(s => s.value > 0),
        issues: Object.entries(issuesMap)
          .map(([name, value]) => ({ name, value }))
          .filter(i => i.value > 0)
          .sort((a, b) => b.value - a.value),
        recent_feedback: reviews.slice(0, 5).map(r => ({
          content: r.content,
          sentiment: r.sentiment
        }))
      };
    } else {
      // Fallback to static if no db reviews yet
      const feedbackPath = path.join(process.cwd(), 'data_science', 'feedback_stats.json');
      if (fs.existsSync(feedbackPath)) {
        feedback = JSON.parse(fs.readFileSync(feedbackPath, 'utf8'));
      }
    }

    return NextResponse.json({
      success: true,
      stats,
      predictions,
      feedback
    });
  } catch (error) {
    console.error('Analytics API Error:', error);
    return NextResponse.json({ success: false, error: 'Failed to load analytics' }, { status: 500 });
  }
}
