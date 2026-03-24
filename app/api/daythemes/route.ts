import { PrismaClientKnownRequestError } from "@/app/generated/prisma/internal/prismaNamespace";
import { prisma } from "@/lib/prisma";
import { error } from "console";
import { NextResponse, NextRequest } from "next/server";
import {z} from "zod"; 

const DayTheme = z.object({
    date: z.iso.date(),
    theme: z.string()
})

export async function GET(){
    const daythemes = await prisma.dayTheme.findMany();
    return NextResponse.json(daythemes);
}

export async function POST(request:NextRequest) {
    
    try {
        const body = await request.json();

        const parsed = DayTheme.safeParse(body); 

        if(!parsed.success){
            return NextResponse.json(
                {error: z.treeifyError(parsed.error)},
                {status: 400}
            )
        }

        const newDayTheme = await prisma.dayTheme.create({
            data: {
                date: new Date(parsed.data.date),
                theme: parsed.data.theme
            }
        })
        
        return NextResponse.json(newDayTheme)
    } catch (error) {

        if(error instanceof PrismaClientKnownRequestError){
            if(error.code === 'P2002'){
                return NextResponse.json(
                    {error: "A daytheme with this date already exists"},
                    {status: 409}
                )
            }
        }

        return NextResponse.json(
            {error: "Internal Server Error"},
            {status: 500}
        ) 
    }
    

}