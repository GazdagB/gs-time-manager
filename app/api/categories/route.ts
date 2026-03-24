import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'
import {z} from "zod"

const Category = z.object({
    name: z.string().min(3, "Name has to be minimum 3 characters"),
    color: z.string().regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, "Please enter a valid hexcode")
})

export async function GET(){
    const categories = await prisma.category.findMany();
    return NextResponse.json(categories)
}

export async function POST(request: Request){
    try {
        const body = await request.json();
        
        const parsed = Category.safeParse(body)

        if(!parsed.success){
            return NextResponse.json(
                {errors: z.treeifyError(parsed.error)},
                {status: 400}
            )
        }
    
         const category = await prisma.category.create({
        data: {
            name: parsed.data.name,
            color: parsed.data.color
        }
     })

    return NextResponse.json(category)
        
    } catch (_error) {
        return NextResponse.json(
            {error: "Internal server error"},
            {status: 500}
        )
    }
   
}