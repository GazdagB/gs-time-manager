import { prisma } from "@/lib/prisma";
import { NextResponse, NextRequest } from "next/server";

export async function GET(){
    const daythemes = await prisma.dayTheme.findMany();
    return NextResponse.json(daythemes);
}

export async function POST(request:NextRequest) {
    const body = await request.json();
    
    const newDayTheme = await prisma.dayTheme.create({
        data: {
            date: new Date(body.date),
            theme: body.theme
        }
    })

    return NextResponse.json(newDayTheme)
}