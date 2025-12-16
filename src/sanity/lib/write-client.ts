import { createClient } from 'next-sanity'

import { apiVersion, dataset, projectId, useCdn } from '../env'

export const writeClient = createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: false, // Always fresh data for writes
    token: process.env.SANITY_API_TOKEN, // Protected by Next.js (server-only if not prefixed with NEXT_PUBLIC)
})

console.log("Write Client Token Present:", !!process.env.SANITY_API_TOKEN);
