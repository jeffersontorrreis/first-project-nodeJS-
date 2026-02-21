import {  prisma } from "@/prisma";

async function seed() {
    await prisma.user.createMany({
        data: [
            {
                name: "Roberto Carlos",
                email: "robcarlos@gmail.com",
            },
            {
                name: "Renato Carlos",
                email: "renatocarlos@gmail.com",
            },
        ]
    })
}

seed().then(() => {
    console.log("Seed completed!")
    prisma.$disconnect()
})