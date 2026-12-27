import { connectDB } from "./DB/connection.db.js";
import userController from "./modules/user/user.controller.js";
import postController from "./modules/post/post.controller.js";
import commentController from "./modules/comment/comment.controller.js";

const bootstrap = async (app, express) => {
  app.use(express.json());

  await connectDB();

  app.use("/users", userController);
  app.use("/user", userController); // the pdf uses /user/:id too
  app.use("/posts", postController);
  app.use("/comments", commentController);

  app.all("{*any}", (req, res) => {
    res.status(404).json({ message: "Invalid route" });
  });

  // global error handler
  app.use((err, req, res, next) => {
    res.status(500).json({ message: "Something went wrong", error: err.message });
  });
};

export default bootstrap;
