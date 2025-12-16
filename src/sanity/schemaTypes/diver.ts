import { defineField, defineType } from 'sanity'

export const diver = defineType({
    name: 'diver',
    title: 'Diver',
    type: 'document',
    fields: [
        defineField({
            name: 'name',
            title: 'Name',
            type: 'string',
        }),
        defineField({
            name: 'grade',
            title: 'Grade',
            type: 'string',
            options: {
                list: [
                    { title: 'Freshman', value: 'Freshman' },
                    { title: 'Sophomore', value: 'Sophomore' },
                    { title: 'Junior', value: 'Junior' },
                    { title: 'Senior', value: 'Senior' },
                ],
            },
        }),
        defineField({
            name: 'school',
            title: 'School',
            type: 'string',
        }),
        defineField({
            name: 'avatar',
            title: 'Avatar',
            type: 'image',
            options: {
                hotspot: true,
            },
        }),
    ],
})
