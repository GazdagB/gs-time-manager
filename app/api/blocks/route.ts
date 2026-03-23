import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
    const blocks = await prisma.timelineBlock.findMany()
    return NextResponse.json(blocks)
}

export async function POST(req: NextRequest){
    const body =  await req.json()
    
    const newBlock = await prisma.timelineBlock.create({
        data: {
            date: new Date(body.date),
            label: body.label,
            startTime: body.startTime,
            endTime: body.endTime,
            color: body.color,
            categoryId: body.categoryId,
        }
    })

    return NextResponse.json(newBlock)
}