import { Router } from "express"
import { QuestionsController } from "@/controllers/questions-controller"

const questionsRoutes = Router()
const questionsController = new QuestionsController()

questionsRoutes.get("/", questionsController.index)
questionsRoutes.get("/:id", questionsController.show)
questionsRoutes.post("/", questionsController.create)
questionsRoutes.put("/:id", questionsController.update)
questionsRoutes.delete("/:id", questionsController.remove)

export { questionsRoutes }
