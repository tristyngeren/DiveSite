'use server'

import { writeClient } from "@/sanity/lib/write-client"
import { revalidatePath } from "next/cache"

export async function createMeet(formData: FormData) {
    const name = formData.get('name') as string
    const date = formData.get('date') as string
    const location = formData.get('location') as string
    const type = formData.get('type') as string

    if (!name || !date || !location || !type) {
        throw new Error('Missing required fields')
    }

    await writeClient.create({
        _type: 'meet',
        name,
        date,
        location,
        type,
    })

    revalidatePath('/meets')
}
