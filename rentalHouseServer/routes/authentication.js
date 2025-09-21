const express = require("express");
const router = express.Router();
const User = require("../models/Users");
const Posts = require("../models/Posts");
const bcrypt = require("bcryptjs");
const nodemailer = require("nodemailer");

// Create a transporter object
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: "roll36chandankumar@gmail.com",
    pass: "cnuu vezt wmmx gxoi",
  },
});

//Route1:create a user using :POST "/api/auth/createUser" no login required
router.post("/createUser", async (req, res) => {
  // Password hashing
  console.log("request data is :" + req.body.name);
  const salt = await bcrypt.genSalt(10);
  const secPass = await bcrypt.hash(req.body.password, salt);

  // User Creation
  user = await new User({
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    password: secPass,
  });
  user.save().then(() => {
    res.json({ msg: "User Created Successfully" });
  });
});

//Route2: Authenticate a user using :POST "/api/auth/login", no login required
router.post("/loginUser", async (req, res) => {
  let login = false;
  const { email, password } = req.body;
  try {
    let user = await User.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ msg: "Please try to login with correct credentials" });
    }
    const passwordCompare = await bcrypt.compare(password, user.password);
    if (!passwordCompare) {
      return res
        .status(400)
        .json({ msg: "Please try to login with correct credentials" });
    }
    let otp = Math.floor(1000 + Math.random() * 9000);
    // Configure the mailoptions object
    const mailOptions = {
      from: "roll36chandankumar@gmail.com",
      to: email,
      subject: "OTP for Login",
      text: `Your one time password (OTP) is ${otp}`,
    };

    // Send the email
    transporter.sendMail(mailOptions, async function (error, info) {
      if (error) {
        console.log("Error:", error);
        login = false;
        res.json({ login, msg: "Internal server error occured" });
      } else {
        login = true;
        res.json({ login,otp, msg: "OTP successfully send to your registred Email Id" });
        console.log("Email sent:", info.response);
        
      }
    });

    
  } catch (error) {
    console.log(error.message);
    res.status(500).send({ login, msg: "Internal server error occured" });
  }
});

//Route2: Authenticate a user using :POST "/api/auth/verifyOtp", OTP verification
router.post("/verifyOtp", async (req, res) => {
  let login = false;
  const { email, password,otp,savedOtp } = req.body;
  try {
    let user = await User.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ msg: "Please try to login with correct credentials" });
    }
    const passwordCompare = await bcrypt.compare(password, user.password);
    if (!passwordCompare) {
      return res
        .status(400)
        .json({ msg: "Please try to login with correct credentials" });
    }
    if(otp != savedOtp){
      return res
      .status(400)
      .json({ msg: "Invalid OTP" });
    }
    login = true;
    res.json({ login, msg: "Successfully Login" });
  } catch (error) {
    console.log(error.message);
    res.status(500).send({ login, msg: "Internal server error occured" });
  }
});

// feching posted || listed property lists
router.post("/fetchListingPost", async (req, res) => {
  try {
    let posts = await Posts.find();
    res.send({ posts });
  } catch (error) {
    res.status(404).send({ error: "No notes found for this user" });
  }
});

// feching posted || listed property lists
router.post("/fetchPostDetails", async (req, res) => {
  try {
    let postsData = await Posts.findOne({ _id:req.body.id });
    res.send({ postsData });
  } catch (error) {
    res.status(404).send({ error: "No notes found for this Property" });
  }
});

//Route1:create listing property using :POST "/api/auth/createList"
router.post("/createPost", async (req, res) => {
  // Post Creation
  posts = await new Posts({
    title: req.body.title,
    property_type: req.body.propertyType,
    listing_type: req.body.listing,
    price: req.body.price,
    bedroom: req.body.bedrooms,
    bath: req.body.bathrooms,
    area: req.body.area,
    address: req.body.address,
    description: req.body.description,
    image: req.body.image,
    created_date: req.body.date,
    created_by: req.body.userId,
    status: "Active",
  });
  posts.save().then(() => {
    res.json({ msg: "New Property Listing Successfully" });
  });
});

module.exports = router;
