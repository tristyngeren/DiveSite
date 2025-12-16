import { defineField, defineType } from 'sanity'

export const meet = defineType({
    name: 'meet',
    title: 'Meet',
    type: 'document',
    fields: [
        defineField({
            name: 'name',
            title: 'Meet Name',
            type: 'string',
        }),
        defineField({
            name: 'date',
            title: 'Date',
            type: 'date',
        }),
        defineField({
            name: 'location',
            title: 'Location',
            type: 'string',
        }),
        defineField({
            name: 'type',
            title: 'Meet Type',
            type: 'string',
            options: {
                list: [
                    { title: '6 Dives', value: '6-dive' },
                    { title: '11 Dives', value: '11-dive' },
                ],
            },
        }),
    ],
})
