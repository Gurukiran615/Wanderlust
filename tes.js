const mongoose = require("mongoose");

mongoose
  .connect(
    "mongodb+srv://gurukiranhosur615:jGvT5BCaB4SH.yi@cluster0.7ynk7dg.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0&authSource=admin",
    {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    }
  )
  .then(() => {
    console.log("✅ Connected successfully!");
    process.exit();
  })
  .catch((err) => {
    console.error("❌ Connection failed:", err);
    process.exit(1);
  });
