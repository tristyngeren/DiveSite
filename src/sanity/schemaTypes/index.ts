import { type SchemaTypeDefinition } from 'sanity'
import { diver } from './diver'
import { meet } from './meet'
import { score } from './score'

export const schema: { types: SchemaTypeDefinition[] } = {
    types: [diver, meet, score],
}
