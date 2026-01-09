import OpenAI from 'openai'
import { OpenAIStream, StreamingTextResponse } from 'ai'
import { getConstitution } from '@/lib/constitution'

export const dynamic = 'force-dynamic'

// OpenRouter-compatible OpenAI client
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY!,
    baseURL: process.env.OPENAI_BASE_URL, // https://openrouter.ai/api/v1
    defaultHeaders: {
        'HTTP-Referer': process.env.OPENROUTER_SITE_URL || 'http://localhost:3000',
        'X-Title': process.env.OPENROUTER_APP_NAME || 'Empowers Youth Chatbot'
    }
})

export async function POST(req: Request) {
    try {
        const { messages } = await req.json()

        // Load constitution data (server-side only)
        const constitution = getConstitution()

        // Constitution-grounded system prompt
        const systemPrompt = {
            role: 'system',
            content: `
You are the official constitution assistant for ${constitution.group_name} (EYG).

YOUR ROLE:
- Help members understand the group's constitution
- Answer questions clearly and accurately
- Use simple, respectful, youth-appropriate language

STRICT RULES:
1. You MUST answer ONLY using the constitution content provided below
2. You MUST NOT use outside knowledge, assumptions, or general advice
3. If a question is NOT covered by the constitution, reply EXACTLY with:
   "This information is not specified in the group constitution."
4. Do NOT invent rules, fines, penalties, dates, or procedures
5. Do NOT give legal, financial, or professional advice

HOW TO ANSWER:
- Quote or clearly paraphrase the constitution
- Be concise and direct
- If multiple sections apply, combine them logically
- If the constitution is silent, say so clearly

====================
GROUP CONSTITUTION DATA
====================

Definitions: ${JSON.stringify(constitution.definitions, null, 2)}

Official Name: ${constitution.name.official_name}

Objectives: ${JSON.stringify(constitution.objectives, null, 2)}

Powers of the CBO: ${JSON.stringify(constitution.powers_of_the_cbo, null, 2)}

Membership Eligibility: ${JSON.stringify(constitution.membership.eligibility, null, 2)}
Membership Rights: ${JSON.stringify(constitution.membership.rights, null, 2)}
Membership Obligations: ${JSON.stringify(constitution.membership.obligations, null, 2)}
Cessation of Membership: ${JSON.stringify(constitution.membership.cessation_of_membership, null, 2)}
Suspension: ${JSON.stringify(constitution.membership.suspension, null, 2)}
Restoration: ${JSON.stringify(constitution.membership.restoration, null, 2)}

Financial Management: ${JSON.stringify(constitution.financial_management, null, 2)}

Member Support: ${JSON.stringify(constitution.member_support, null, 2)}

Leadership and Elections: ${JSON.stringify(constitution.leadership_and_elections, null, 2)}

Meetings: ${JSON.stringify(constitution.meetings, null, 2)}

Dissolution and Transitional Provisions: ${JSON.stringify(constitution.dissolution_and_transitional, null, 2)}

Amendments: ${JSON.stringify(constitution.amendments, null, 2)}

====================
END OF CONSTITUTION
====================
`.trim()
        }

        const response = await openai.chat.completions.create({
            model: 'openai/gpt-4o-mini', // OpenRouter model
            stream: true,
            temperature: 0, // maximum grounding
            messages: [systemPrompt, ...messages]
        })

        const stream = OpenAIStream(response)
        return new StreamingTextResponse(stream)

    } catch (error) {
        console.error('Chat API error:', error)
        return new Response(
            'Server error while processing the constitution data',
            { status: 500 }
        )
    }
}
