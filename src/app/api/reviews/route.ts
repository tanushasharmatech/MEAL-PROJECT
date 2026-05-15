import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import * as jose from 'jose';

export async function POST(req: Request) {
  try {
    const { content, rating } = await req.json();

    if (!content || !rating) {
      return NextResponse.json({ success: false, error: 'Content and rating are required' }, { status: 400 });
    }

    // Basic authentication to get userId (if logged in)
    let userId = null;
    const cookieHeader = req.headers.get('cookie');
    if (cookieHeader) {
      const tokenMatch = cookieHeader.match(/auth-token=([^;]+)/);
      if (tokenMatch) {
        const token = tokenMatch[1];
        try {
          const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'fallback-secret-key-123');
          const { payload } = await jose.jwtVerify(token, secret);
          userId = payload.userId as string;
        } catch (e) {
          // Ignore auth errors, allow anonymous reviews if necessary, or just don't set userId
        }
      }
    }

    // Simple Lexicon-based Sentiment Classification
    const lowerContent = content.toLowerCase();
    const posKeywords = ["delicious", "excellent", "amazing", "great", "loved", "perfectly", "best", "good", "fresh", "helpful"];
    const negKeywords = ["disappointed", "late", "cold", "spicy", "small", "salty", "upset", "bland", "worst", "terrible", "bad"];

    let posScore = 0;
    let negScore = 0;

    posKeywords.forEach(word => { if (lowerContent.includes(word)) posScore++; });
    negKeywords.forEach(word => { if (lowerContent.includes(word)) negScore++; });

    let sentiment = "Neutral";
    if (posScore > negScore) {
      sentiment = "Positive";
    } else if (negScore > posScore) {
      sentiment = "Negative";
    }

    // Save to database
    const review = await prisma.review.create({
      data: {
        content,
        rating: Number(rating),
        userId,
        sentiment
      }
    });

    return NextResponse.json({ success: true, review });
  } catch (error) {
    console.error('Review API Error:', error);
    return NextResponse.json({ success: false, error: 'Failed to submit review' }, { status: 500 });
  }
}
