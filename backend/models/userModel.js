const db = require("../config/db");

// créer un utilisateur
const createUser = async (user) => {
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
  } = user;

  const result = await db.query(
    `INSERT INTO users 
    (fullname, email, password, title, phone, city, country, bio, profile_image)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
    RETURNING id, fullname, email, password`,
    [
      fullname,
      email,
      password,
      title,
      phone,
      city,
      country,
      bio,
      profile_image,
    ]
  );

  return result.rows[0];
};

// vérifier email existant (REGISTER)
const findUserByEmail = async (email) => {
  const result = await db.query(
    "SELECT * FROM users WHERE email = $1",
    [email]
  );
  return result.rows[0];
};

//
// 🔐 LOGIN FUNCTION (AJOUTÉE)
//
const loginUser = async (email) => {
  const result = await db.query(
    `SELECT id, fullname, email, password 
     FROM users 
     WHERE email = $1`,
    [email]
  );

  return result.rows[0];
};

module.exports = {
  createUser,
  findUserByEmail,
  loginUser,
};