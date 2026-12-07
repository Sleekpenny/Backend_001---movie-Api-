import express from "express";

const router = express.Router();

router.get("/", (res, req) => {
    res.json({ httpMethod: "get" })
})

router.post("/", (res, req) => {
    res.json({ httpMethod: "post" })
})

router.put("/", (res, req) => {
    res.json({ httpMethod: "put" })
})

router.delete("/", (res, req) => {
    res.json({ httpMethod: "delete"})
})

export default router;