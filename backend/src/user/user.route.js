const express = require('express');
const router = express.Router();
const User = require('./user.model');
const generateWebToken = require('../middleware/generateToken');
const verifyToken = require('../middleware/verifyToken');

router.post('/register', async (req, res)=>{
   try{
    const {username, email, password} = req.body;
    const user = new User({email, username, password});
    await user.save();
    return res.status(201).send({message : 'User registered Successfully !!!'})
   } catch(error){
     console.error("Error", error)
     return res.status(500).send({message: error})
   }
})

router.post('/login', async (req,res) => {
    try {
        const {email,password} = req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.status(404).send({message : 'User not found !!!'});
        }

        const isMatch = await user.comparePassword(password);
        if(!isMatch){
            return res.status(401).send({message : "Password not match"})
        }
 
        const token = await generateWebToken(user._id);
       
        res.cookie('token', token, {
            httpOnly: true,
            secure: true,
            sameSite: 'None'
        });

        res.status(200).send({
            message : 'User logged In Successfully', 
            token,
            user: {
                _id: user._id,
                email: user.email,
                username: user.username,
                role: user.role,
                profileImage: user.profileImage,
                bio: user.bio,
                profession: user.profession,
            },});

    } catch (error) {
        console.error("Error while login the error", error);
        return res.status(500).send({message : error})
    }
})

router.post('/logout', async (req, res) => {
   res.clearCookie("token");
   res.status(200).send({message: 'Logged out Successfully'})
})

router.get('/users', verifyToken, async (req, res) => {
    try {
        const users = await User.find({},"id email role").sort({createdAt: -1});
        res.status(200).send(users);
    } catch (error) {
        console.error("Error fetching users", error);
        res.status(500).send({message: "Error fetching users"})
    }
})

router.delete('/users/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const user = await User.findByIdAndDelete(id);
        if(!user){
            return res.status(404).send({message: "User not found"})
        }
        res.status(200).send({message: "User deleted successfully"})
    } catch (error) {
        console.error("error deleting user", error)
        res.status(500).send({message:'Error deleting user'})
    }
})

router.put('/users/:id', async (req, res) => {
   try {
    const {id} = req.params;
    const {role} = req.body;
    const user = await User.findByIdAndUpdate(id, {role}, {new : true});
    if(!user) {
        return res.status(404).send({message: 'User not found'});
    }
    res.status(200).send({message: 'User role updated successfully', user})
   } catch (error) {
      console.error("Error updating user role", error);
      res.status(500).send({message: 'Error updating user role'});
   }
})

router.patch('/edit-profile', async (req, res) => {
  try {
    const { userId, username, profileImage, bio, profession} = req.body;
    if(!userId){
        return res.status(400).send({message: 'User ID is required'})
    }
    const user = await User.findById(userId);
    if(!user){
        return res.status(400).send({message : "User not found"})
    }
    
    if (username != undefined) user.username = username;
    if (profileImage != undefined) user.profileImage = profileImage;
    if (bio != undefined) user.bio = bio;
    if (profession != undefined)  user.profession = profession;

    await user.save();

    res.status(200).send({
        message: 'Profile updated successfully',
        user : {
            _id : user._id,
            username: user.username,
            email: user.email,
            profileImage : user.profileImage,
            bio: user.bio, 
            profession: user.profession,
            role: user.role,
        },
    })

  } catch (error) {
    console.error("Error updating user profile", error);
    res.status(500).send({message : "Error updating user profile"})
  }
})
module.exports = router;