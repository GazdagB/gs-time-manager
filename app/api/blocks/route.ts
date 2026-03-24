import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import {z} from "zod"; 

const Block = z.object({
    date: z.iso.date(),
    label: z.string(),
    startTime: z.iso.time(),
    endTime: z.iso.time(),
    color: z.string().regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, "Please enter a valid hexcode"),
    categoryId: z.number()
})

export async function GET() {
    const blocks = await prisma.timelineBlock.findMany()
    return NextResponse.json(blocks)
}

export async function POST(req: NextRequest){
    try{

    const body =  await req.json()
    
    const parsed = Block.safeParse(body)

    if(!parsed.success){
        return NextResponse.json(
            {error: z.treeifyError(parsed.error),},
            {status: 400}
           
        )
    }

     
    const newBlock = await prisma.timelineBlock.create({
        data: {
            date: new Date(parsed.data.date),
            label: parsed.data.label,
            startTime: parsed.data.startTime,
            endTime: parsed.data.endTime,
            color: parsed.data.color,
            categoryId: parsed.data.categoryId,
        }
    })

    return NextResponse.json(newBlock)
}catch(_error){
    return NextResponse.json(
        {error: "Initial Server Error",},
        {status: 500}
    )
}

}