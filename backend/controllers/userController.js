const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

//
// 🔐 REGISTER
//
const registerUser = async (req, res) => {
  try {
    const {
      fullname,
      email,
      password,
      title,
      phone,
      city,
      country,
      bio,
      profile_image,
    } = req.body;

    // check email
    const existingUser = await User.findUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ message: "Email déjà utilisé" });
    }

    // hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // create user
    const newUser = await User.createUser({
      fullname,
      email,
      password: hashedPassword,
      title,
      phone,
      city,
      country,
      bio,
      profile_image,
    });

    res.status(201).json({
      message: "Utilisateur créé avec succès",
      user: {
        id: newUser.id,
        fullname: newUser.fullname,
        email: newUser.email,
      },
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

//
// 🔐 LOGIN (AJOUTÉ)
//
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. find user
    const user = await User.findUserByEmail(email);

    if (!user) {
      return res.status(400).json({ message: "Email incorrect" });
    }

    // 2. check password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Mot de passe incorrect" });
    }

    // 3. generate JWT
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Connexion réussie",
      token,
      user: {
        id: user.id,
        fullname: user.fullname,
        email: user.email,
        phone: user.phone,
        city: user.city,
        country: user.country,
      },
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

module.exports = {
  registerUser,
  loginUser,
};