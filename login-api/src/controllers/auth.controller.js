const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { nombre, email, password } = req.body;

    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: "El usuario ya existe" });

    const salt = bcrypt.genSaltSync(10);
    const passwordHash = bcrypt.hashSync(password, salt);

    user = new User({ nombre, email, password: passwordHash });
    await user.save();

    res.json({ message: "Usuario registrado correctamente" });
  } catch (err) {
    res.status(500).json({ message: "Error en el servidor" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    let user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Credenciales incorrectas" });

    const valid = bcrypt.compareSync(password, user.password);
    if (!valid) return res.status(400).json({ message: "Credenciales incorrectas" });

    const token = jwt.sign({ uid: user._id }, process.env.JWT_SECRET);

    res.json({
      message: "Login exitoso",
      token
    });
  } catch {
    res.status(500).json({ message: "Error en el servidor" });
  }
};
