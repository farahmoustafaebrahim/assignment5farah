// Postman collection link:
// https://farahmoustafaebrahim-4267084.postman.co/workspace/Farah-Moustafa's-Workspace~263be043-1ef3-4276-8342-a3fd09364235/collection/60449656-5393e566-31f5-47fc-ab29-10b830148a0c?action=share&creator=60449656

import express from "express";
import bootstrap from "./src/app.controller.js";

const app = express();
const port = 3000;

await bootstrap(app, express);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
