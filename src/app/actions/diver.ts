'use server'

import { writeClient } from "@/sanity/lib/write-client"
import { revalidatePath } from "next/cache"

export async function createDiver(formData: FormData) {
    const name = formData.get('name') as string
    const grade = formData.get('grade') as string
    const school = formData.get('school') as string

    // Note: Avatar upload is more complex, skipping for MVP initial step or adding later.
    // We will basic text fields first.

    if (!name || !grade || !school) {
        throw new Error('Missing required fields')
    }

    await writeClient.create({
        _type: 'diver',
        name,
        grade,
        school,
    })

    revalidatePath('/divers')
}

export async function updateDiver(id: string, formData: FormData) {
    const name = formData.get('name') as string
    const grade = formData.get('grade') as string
    const school = formData.get('school') as string

    if (!id || !name || !grade || !school) {
        throw new Error('Missing required fields')
    }

    await writeClient.patch(id).set({
        name,
        grade,
        school,
    }).commit()

    revalidatePath(`/divers/${id}`)
    revalidatePath('/divers')
}
