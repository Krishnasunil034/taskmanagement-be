const userModel = require("../model/userModel");

exports.registerUser = async (req, res) => {
  try {
  console.log("data recieved in the backend")
let  title=req.body.title
let description=req.body.description
let startDate=req.body.startDate
let endDate=req.body.endDate
let status=req.body.status
let percentage=req.body.percentage

let newUser = new userModel({title,description,startDate,endDate,status,percentage})
await newUser.save()
res.status(200).json({message:"user Registered successfully",user:newUser})

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in the server" });
  }
};

exports.getUserDetails = async (req, res) => {
  try {
    let userDetails = await userModel.find();
    res.status(200).json(userDetails);
  } catch (error) {
    console.log(error);
    res.status(200).json({ message: "something went wrong in the server" });
  }
};

exports.deleteUser = async (req, res) => {
  try {
  
  let { id } = req.params;
  let deletedUser = await userModel.findByIdAndDelete(id);
  res.status(200).json(deletedUser);


  } catch (error) {
    console.log(error);
    res.status(200).json({ message: "something went wrong in the server" });
  }
};

exports.editUser=async(req,res)=>{
    try {

        let {id}=req.params
        let {title,description,startDate,endDate,status,percentage}=req.body
        let editedUser=await userModel.findByIdAndUpdate(
            {_id:id},{title,description,startDate,endDate,status,percentage},
            {new:true}
        )
       res.status(200).json(editedUser);

    } catch (error) {
        console.log(error)
        res.status(500).json({message:"something went wrong in the server"})
    }
}
