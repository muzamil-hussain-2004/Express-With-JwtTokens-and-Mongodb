const asyncHandler = require("express-async-handler")
const User = require("../models/userModel")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const registerUser = asyncHandler(async(req,res) => {
  const { username, email, password } = req.body;
  if(!username, !email, !password) {
    res.status(404)
    throw new Error("All fields are mendatory");
  }
  const userAvailable = await User.findOne({ email }); 
  if(userAvailable) {
     res.status(400)
    throw new Error("User alreay registered");
  }
  const hashedPassword = await bcrypt.hash(password,10);
  const user = await User.create({
    username,
    email,
    password:hashedPassword
  });
  res.status(201).json({message:"User registered successfully", user});
});

const LoginUser = asyncHandler(async(req,res) => {
  const {email, password} = req.body
  if(!email || !password) {
    res.status(400)
    throw new Error("Must provide email and password");
  }
  const user = await User.findOne({ email });
  if(user && (await bcrypt.compare(password, user.password))) {
    const accessToken = jwt.sign(
      {
        user: {
          username: user.username,
          email: user.email,
          id: user.id
        },
      } , process.env.ACCESS_SECRET_TOKEN, { expiresIn: "10m" }
    );
    res.status(200).json({ accessToken })
  } else {
  res.status(401)
  throw new Error("email or password not valid")
}
}); 

const currentUser = asyncHandler(async(req,res) => {
 res.json({message:"Current User Info" , user: req.user});
});

module.exports = {registerUser, LoginUser, currentUser};