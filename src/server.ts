import "express-async-errors"
import express, { Request, Response, NextFunction } from "express"
import { routes } from "./routes"

const PORT = 3333
const app = express()
app.use(express.json())
app.use(routes)


app.use((error: any, request: Request, response: Response, _: NextFunction) => {
  if(error?.code === "P2003") {
    return response.status(400).json({ message: "Foreign key constraint invalid" })
  }
  if(error?.name === "ZodError") {
    return response.status(400).json({ message: "Invalid request data", issues: error.flatten().fieldErrors })
  }
  response.status(500).json({ message: error.message })
})

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`))
