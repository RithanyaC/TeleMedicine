const rules = require('./symptomRules');

const analyzeSymptoms = (patientSymptoms) => {
    // Normalize input
    const symptoms = patientSymptoms.map(s => s.toLowerCase());

    let bestMatch = {
        severity: 'low',
        specialist: 'General Physician',
        condition: 'General Checkup'
    };

    let maxMatchedSymptoms = 0;

    // Iterate through rules to find best match
    for (const rule of rules) {
        const ruleSymptoms = rule.symptoms.map(s => s.toLowerCase());

        // Count how many symptoms match this rule
        const matchCount = ruleSymptoms.filter(s => symptoms.includes(s)).length;

        // Simple heuristic: usage of weighted matching could be better, but this works for now
        if (matchCount > maxMatchedSymptoms) {
            maxMatchedSymptoms = matchCount;
            bestMatch = {
                severity: rule.severity,
                specialist: rule.specialist,
                condition: rule.condition
            };
        }
    }

    // Red Flag Check (Override)
    if (symptoms.includes('chest pain') || symptoms.includes('unconscious')) {
        bestMatch.severity = 'high';
        bestMatch.condition = 'CRITICAL EMERGENCY';
    }

    return bestMatch;
};

module.exports = { analyzeSymptoms };
