import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function GET(){
    const categories = await prisma.category.findMany();
    return NextResponse.json(categories)
}

export async function POST(request: Request){
    const body = await request.json(); 
    const category = await prisma.category.create({
        data: {
            name: body.name,
            color: body.color
        }
    })
    return NextResponse.json(category)
}