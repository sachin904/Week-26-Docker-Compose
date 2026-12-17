import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import express from "express";
const app = express();
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prismaclient = new PrismaClient({ adapter });
app.get("/", async (req, res) => {
    const data = await prismaclient.user.findMany();
    res.json({
        data
    });
});
app.post("/", async (req, res) => {
    await prismaclient.user.create({
        data: {
            username: Math.random().toString(),
            password: Math.random().toString()
        }
    });
    res.json({
        "message": "post endpoint"
    });
});
app.listen(3000);
//# sourceMappingURL=index.js.map