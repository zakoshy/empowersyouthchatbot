import fs from 'fs'
import path from 'path'

// Full TypeScript type for the updated constitution.json
export type Constitution = {
    group_name: string
    short_name: string
    founded_year: number
    constitution_version: string
    last_updated: string
    definitions: Record<string, string>
    name: { official_name: string }
    objectives: string[]
    powers_of_the_cbo: string[]
    membership: {
        eligibility: {
            description: string
            requirements: string[]
            registration_fee: number
        }
        rights: string[]
        obligations: string[]
        cessation_of_membership: {
            conditions: string[]
            withdrawal_rules: {
                notice_period_days: number
                liabilities: string
            }
        }
        suspension: { grounds: string[] }
        restoration: { conditions: string[] }
    }
    financial_management: {
        contributions: {
            registration_fee: number
            monthly_contribution: number
            deficit_funds_policy: string
        }
        sources_of_funds: string[]
        banking: {
            account_holding: string
            signatories: string[]
            signing_rule: string
        }
        refunds: {
            general_rule: string
            non_refundable: string
            exception: string
        }
    }
    member_support: {
        bereavement_support: {
            description: string
            mandatory_contribution: number
            non_payment_policy: string
        }
    }
    leadership_and_elections: {
        chairperson: { eligibility: string; duties: string[] }
        secretary: { eligibility: string; duties: string[] }
        coordinator: { duties: string[] }
        treasurer: { duties: string[] }
        elections: {
            agm_election: string
            election_majority_rule: string
            term_duration_years: number
        }
    }
    meetings: {
        member_meetings: {
            frequency: string
            attendance_rules: { late_penalty: number; absence_penalty: number; three_consecutive_absences: string }
            special_meetings: string
        }
        agm: { frequency: string; purpose: string[] }
    }
    dissolution_and_transitional: {
        dissolution: string
        transitional_provisions: string[]
    }
    amendments: {
        instituting_amendment: string
        procedure: string[]
    }
}

// Function to safely load constitution.json
export function getConstitution(): Constitution {
    const filePath = path.join(
        process.cwd(),
        'src',
        'data',
        'constitution.json'
    )

    if (!fs.existsSync(filePath)) {
        throw new Error('constitution.json not found')
    }

    const file = fs.readFileSync(filePath, 'utf-8')
    return JSON.parse(file)
}
