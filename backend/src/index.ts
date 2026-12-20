import "dotenv/config";
import app from "./app";

const port = process.env.PORT || process.env.Port || 3000;

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});