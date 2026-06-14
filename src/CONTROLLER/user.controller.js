const userModel = require("../MODEL/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

async function userRegister(req,res){
    const { username,email, password,role="user" } = req.body;

    const userAlreadyExist = await userModel.findOne({$or:[
        {username},
            {email}
        ]});

    if(userAlreadyExist){
        return res.status(409).send({
            message:"User already exist",
        })
    }


    const hash = await bcrypt.hash(password,10);

    const createUser = await userModel.create({
        username,
        email,
        password: hash,
        role
    })

    const token = await jwt.sign({
        id: createUser._id,
        role:createUser.role,
    },process.env.JWT_SECRET);

    res.cookie("token",token);

    res.status(201).json({
        message:"Successfully registered",
        createUser: {
            id: createUser._id,
            username: createUser.username,
            email: createUser.email,
            password: createUser.role
        }

    })
}


module.exports = { userRegister };