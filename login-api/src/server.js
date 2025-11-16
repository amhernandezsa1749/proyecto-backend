require("dotenv").config();
const app = require("./app");
const connectDB = require("./database/db");

connectDB(); // Conectar a MongoDB

app.listen(process.env.PORT, () => {
  console.log(`Servidor corriendo en el puerto ${process.env.PORT}`);
});
