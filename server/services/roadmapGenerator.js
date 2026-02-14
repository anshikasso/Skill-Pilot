import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const ROADMAP_PROMPT = `You are an expert career coach. Create a personalized 30-day career roadmap based STRICTLY on the resume data provided.

CRITICAL RULES - FOLLOW EXACTLY:
1. Base EVERY milestone on the person's ACTUAL skills, tools, frameworks, and experience from the data. Never suggest generic tasks.
2. A frontend developer with React experience gets React-specific tasks. A data analyst gets analytics tasks. Match advice to their real skills.
3. Infer experience level from job titles and years. Junior vs senior get different milestone difficulty.
4. If they have GitHub validated: include repo/portfolio tasks. If LinkedIn: include networking tasks.
5. Return: { "milestones": [ {...}, {...} ] } with EXACTLY 15 milestones.
6. Each: { "title": "short action", "description": "specific how-to", "days": 1-7 }
7. Total days ~30. Order: resume/portfolio first, then outreach, applications, interview prep.
8. Milestones must be concrete and achievable. Reference their actual tools (e.g., "Update your React projects on GitHub" if they use React).

Return ONLY valid JSON. No markdown.`;

export async function generateRoadmap(skills, profileData = {}) {
  const context = {
    skills: skills.skills || [],
    languages: skills.languages || [],
    tools: skills.tools || [],
    frameworks: skills.frameworks || [],
    extracurricular: skills.extracurricular || [],
    hasGitHub: !!profileData.githubValid,
    hasLinkedIn: !!profileData.linkedInValid,
  };

  const contextStr = JSON.stringify(context, null, 2);

  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: 'You generate personalized career roadmaps. Return ONLY a valid JSON object with a "milestones" array.',
      },
      {
        role: 'user',
        content: `${ROADMAP_PROMPT}\n\n--- PROFILE DATA ---\n${contextStr}\n--- END ---`,
      },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.3,
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error('No roadmap from AI');

  let parsed;
  try {
    const clean = content.replace(/```json?\s*|\s*```/g, '').trim();
    parsed = JSON.parse(clean);
  } catch {
    throw new Error('Invalid roadmap format');
  }

  let milestones = parsed.milestones || parsed.items || parsed;
  if (!Array.isArray(milestones)) milestones = [];

  return milestones.slice(0, 15).map((m) => ({
    title: m.title || 'Task',
    description: m.description || '',
    days: Math.min(7, Math.max(1, parseInt(m.days, 10) || 2)),
  }));
}
