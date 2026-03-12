const mongoose = require("mongoose");

mongoose
  .connect(
    process.env.connectionString
  )
  .then(() => {
    console.log("successfullyconnected to mongoDb");
  })
  .catch((err) => {
    console.log(err);
  });
