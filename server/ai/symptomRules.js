// Simple Rule-Based Engine for Rural Health
// Mapping Symptoms -> Severity & Specialist

const rules = [
    {
        symptoms: ['Chest Pain', 'Difficulty Breathing', 'Sweating'],
        severity: 'high',
        specialist: 'Cardiologist',
        condition: 'Potential Cardiac Event'
    },
    {
        symptoms: ['Fever', 'Cough', 'Sore Throat'],
        severity: 'medium',
        specialist: 'General Physician',
        condition: 'Viral Infection / Flu'
    },
    {
        symptoms: ['Headache', 'Nausea', 'Sensitivity to Light'],
        severity: 'medium',
        specialist: 'Neurologist',
        condition: 'Migraine'
    },
    {
        symptoms: ['Stomach Pain', 'Vomiting', 'Diarrhea'],
        severity: 'medium',
        specialist: 'Gastroenterologist',
        condition: 'Food Poisoning / Gastritis'
    },
    {
        symptoms: ['Skin Rash', 'Itching'],
        severity: 'low',
        specialist: 'Dermatologist',
        condition: 'Allergic Reaction'
    },
    {
        symptoms: ['Joint Pain', 'Swelling'],
        severity: 'low',
        specialist: 'Orthopedic',
        condition: 'Arthritis / Injury'
    }
];

module.exports = rules;
