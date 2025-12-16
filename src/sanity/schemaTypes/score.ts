import { defineField, defineType } from 'sanity'

export const score = defineType({
    name: 'score',
    title: 'Score',
    type: 'document',
    fields: [
        defineField({
            name: 'diver',
            title: 'Diver',
            type: 'reference',
            to: { type: 'diver' },
        }),
        defineField({
            name: 'meet',
            title: 'Meet',
            type: 'reference',
            to: { type: 'meet' },
        }),
        defineField({
            name: 'diveNumber',
            title: 'Dive Number',
            type: 'string',
            description: 'e.g., 101B',
        }),
        defineField({
            name: 'difficulty',
            title: 'Degree of Difficulty (DD)',
            type: 'number',
        }),
        defineField({
            name: 'judgesScores',
            title: 'Judges Scores',
            type: 'array',
            of: [{ type: 'number' }],
        }),
        defineField({
            name: 'totalScore',
            title: 'Total Score',
            type: 'number',
            description: 'Calculated score',
        }),
    ],
})
