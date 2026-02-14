import { createRequire } from 'module';
import OpenAI from 'openai';
import mammoth from 'mammoth';

const require = createRequire(import.meta.url);
const pdf = require('pdf-parse');

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SKILL_EXTRACTION_PROMPT = `You are an expert resume analyst. Your task is to extract ONLY information that is EXPLICITLY written in the resume text. Do NOT infer, assume, guess, or add anything. Accuracy is critical.

Return a JSON object with EXACTLY this structure:
{
  "skills": ["skill1", "skill2"],
  "languages": ["language1", "language2"],
  "tools": ["tool1", "tool2"],
  "frameworks": ["framework1", "framework2"],
  "extracurricular": ["activity1", "activity2"]
}

STRICT RULES:
1. skills: Only soft/hard skills that appear word-for-word or with minor phrasing (e.g., "Project Management", "Data Analysis", "Problem Solving")
2. languages: Human languages (English, Spanish) AND programming languages (Python, JavaScript) - only if clearly listed
3. tools: Specific software, IDEs, platforms (Figma, Jira, Git, VS Code, Excel, Notion)
4. frameworks: Tech frameworks (React, Django), methodologies (Agile, Scrum), libraries - must be named in the resume
5. extracurricular: Certifications, volunteer work, side projects, clubs, awards - only if explicitly mentioned

If a category has no clear mention, return an empty array []. Never invent skills. Use the exact wording from the resume when possible. Return ONLY valid JSON, no other text.`;

export async function extractTextFromResume(buffer, mimetype) {
  if (mimetype === 'application/pdf') {
    const data = await pdf(buffer);
    return data.text;
  }
  if (
    mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    mimetype === 'application/msword'
  ) {
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  }
  throw new Error('Unsupported file type. Use PDF or Word (.doc, .docx)');
}

export async function analyzeResume(buffer, mimetype) {
  const rawText = await extractTextFromResume(buffer, mimetype);

  if (!rawText || rawText.trim().length < 50) {
    throw new Error('Could not extract meaningful text from the resume. Ensure the file is not scanned/image-only.');
  }

  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: 'You extract structured data from resumes. Return ONLY valid JSON, no other text.',
      },
      {
        role: 'user',
        content: `${SKILL_EXTRACTION_PROMPT}\n\n--- RESUME TEXT ---\n${rawText.slice(0, 12000)}\n--- END ---`,
      },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.1,
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error('No analysis result from AI');

  let parsed;
  try {
    const clean = content.replace(/```json?\s*|\s*```/g, '').trim();
    parsed = JSON.parse(clean);
  } catch {
    throw new Error('Invalid AI response format');
  }

  const result = {
    skills: Array.isArray(parsed.skills) ? parsed.skills : [],
    languages: Array.isArray(parsed.languages) ? parsed.languages : [],
    tools: Array.isArray(parsed.tools) ? parsed.tools : [],
    frameworks: Array.isArray(parsed.frameworks) ? parsed.frameworks : [],
    extracurricular: Array.isArray(parsed.extracurricular) ? parsed.extracurricular : [],
  };

  return result;
}
