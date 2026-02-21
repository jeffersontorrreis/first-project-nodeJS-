import { Request, Response } from "express"

import { prisma } from "@/prisma"

import { z } from "zod"

// Esquema de validação para criação de perguntas
const createSchema = z.object({
    title: z.string().min(1),
    content: z.string().min(1),
    user_id: z.string().uuid(), // ajuste se não for UUID
  })

class QuestionsController {

  async index(request: Request, response: Response) {
    const questions = await prisma.question.findMany({
      where: {
        title: {
          contains: request.query.title?.toString().trim(),
          mode: "insensitive", //não diferencia maiúsculas de minúsculas
        },
      },
      orderBy: { createdAt: "asc" },  // ordena por data de criação, mais antigas primeiro
    })

    return response.json(questions)
  }

  async show(request: Request, response: Response) {
    const { id } = request.params

    const question = await prisma.question.findUnique({ where: { id } })
    
    return response.json(question)
  }

  async create(request: Request, response: Response) {
    const { title, content, user_id } = createSchema.parse(request.body)
    
    await prisma.question.create({ data: { title, content, userId: user_id } })

    return response.status(201).json()
  }

  async update(request: Request, response: Response) {
    const { id } = request.params

    const { title, content } = request.body

    await prisma.question.update({data: { title, content }, where: { id } })

    return response.json()
  }

  async remove(request: Request, response: Response) {
    const { id } = request.params
    await prisma.question.delete({ where: { id } })
    return response.json()
  }
}

export { QuestionsController }
