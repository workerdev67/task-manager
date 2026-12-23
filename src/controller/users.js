import Promisepool from "../db/db.js";
import bcrypt, { hash } from "bcryptjs";
import dotevn from "dotenv";
import JWT from "jsonwebtoken";
import { RedisClient } from "../db/redis.js";
import Redis from "ioredis";

dotevn.config();

export const createUser = async (req, res) => {
  try {
    const body = req.body;
    console.log(body);
    const { name, email, password } = body;

    if (!name || !email || !password) {
      return res.status(401).json({
        message: "Invalid or Incomplete Input",
      });
    }

    let hashpass = await bcrypt.hash(password, 10);
    console.log(hashpass);

    const Uid = Math.floor(10020 + Math.random()*108108)
    const user_id = `USER-ABC-001${Uid}`

    const [db] = await Promisepool.query(
      `SELECT * from users where email = ?`,
      [email],
    );
    console.log("verifying db data is :-", db);

    if (db.length !== 0) {
      res.status(403).json({
        message: "Data already Exist please Check input again",
      });
    }

    const [addValue] = await Promisepool.query(
      `INSERT INTO users(name, email, password , user_Id) VALUES(?, ?, ? , ?)`,
      [name.trim(), email.trim(), hashpass , user_id],
    );

    console.log("added value is :-", addValue);

    console.log(addValue);

    return res.status(201).json({
      message: "User Created SucessFully",
      name: name,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const userLogin = async (req, res) => {
  try {
    const body = req.body;
    console.log(body);

    const { email, password } = body;
    console.log(email, body);

    if (!email || !password) {
      return res.status(401).json({
        message: "Invalid or Incoorect input Please check and Try Again",
      });
    }

    const [dbCheck] = await Promisepool.query(
      `Select * from users Where email = ?`,
      [email],
    );
    console.log(dbCheck);

    if (!dbCheck || dbCheck.length === 0) {
      return res.status(403).json({
        message: "User not Found Please Register first",
      });
    }

    const Comppassword = dbCheck[0].password;
    console.log(password);

    const id = dbCheck[0].user_Id
    console.log(id);

    const hashPassb = await bcrypt.compare(password, Comppassword);

    if (!hashPassb || email !== dbCheck[0].email) {
      return res.status(403).json({
        message: "invalid email or password",
      });
    }

    let fid = dbCheck[0]?.id
    console.log("id is :- ",fid);
    const createToken = JWT.sign(
      { user_id : id , email: dbCheck[0].email, id: dbCheck[0].id , name: dbCheck[0].name },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN },
    );
    console.log(createToken);

    const createSession = JWT.sign(
      { email: dbCheck[0].email, id: id, name: dbCheck[0].name },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN_SESSION },
    );
    console.log(createToken);

    if (RedisClient && RedisClient.isOpen) {
      await RedisClient.setEx(`SESSION:${id}`, 3600, createSession);
    }

    return res.status(200).json({
      message: "LoggedIn sucssFully",
      data: dbCheck[0].name,
      id: id,
      token: {
        token: createToken,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
