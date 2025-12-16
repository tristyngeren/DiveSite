import { client } from "@/sanity/lib/client";
import { notFound } from "next/navigation";
import DiveSheetForm from "@/components/DiveSheetForm";

export const dynamic = 'force-dynamic';

interface Props {
    params: Promise<{ id: string; diverId: string }>
}

async function getData(meetId: string, diverId: string) {
    const meet = await client.fetch(`*[_type == "meet" && _id == $id][0]`, { id: meetId });
    const diver = await client.fetch(`*[_type == "diver" && _id == $id][0]`, { id: diverId });

    // Fetch existing scores ordered by diveNumber (or created time)
    const scores = await client.fetch(`
        *[_type == "score" && meet._ref == $meetId && diver._ref == $diverId] 
        | order(diveNumber asc)
    `, { meetId, diverId });

    return { meet, diver, scores };
}

export default async function SheetPage(props: Props) {
    const params = await props.params; // Next.js 15 await params
    const { id: meetId, diverId } = params;

    const { meet, diver, scores } = await getData(meetId, diverId);

    if (!meet || !diver) {
        notFound();
    }

    // Determine row count 
    const typeStr = meet.type || "6-dive";
    const initialRowCount = parseInt(typeStr) || 6;

    // Convert Sanity scores to component rows (simple mapping)
    // We need to parse '101B' into '101' and 'B' if possible, or just dump it in number.
    // The previous save logic combined them: `diveNumber: dive.diveNumber + dive.position`
    // So we try to split them back.
    const initialData = scores.map((s: any) => {
        // Naive split: last char is position if letter?
        const lastChar = s.diveNumber.slice(-1);
        const isLetter = /[A-D]/i.test(lastChar);

        return {
            diveNumber: isLetter ? s.diveNumber.slice(0, -1) : s.diveNumber,
            position: isLetter ? lastChar : '',
            description: '', // We don't save this yet
            dd: s.difficulty?.toString() || '',
            j1: s.judgesScores?.[0]?.toString() || '',
            j2: s.judgesScores?.[1]?.toString() || '',
            j3: s.judgesScores?.[2]?.toString() || '',
        };
    });

    return (
        <DiveSheetForm
            key={meetId}
            meetId={meetId}
            diverId={diverId}
            diverName={diver.name}
            meetName={meet.name}
            initialRowCount={initialRowCount}
            initialData={initialData}
        />
    )
}
