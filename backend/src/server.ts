import app from "./app.js";

const PORT = Number(process.env.PORT ?? 3000);

app.listen(PORT, () => {
    console.log(`Language Tool server running at http://localhost:${PORT}`);
});