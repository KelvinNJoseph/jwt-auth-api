//check username, password on post(login) request
//if exist create new JWT
//send back to front-end

//setup authentication so only the request qith JWT can access the dashboard
const jwt = require('jsonwebtoken');
require('dotenv').config();
const CustomAPIError = require('../errors/custom-error');


const login = async(req, res) =>{
  const { username, password } = req.body;
  //mongo
  //Joi
  //check in controller
  if (!username || !password) {
    throw new CustomAPIError("Please provide username and password", 400);
  }
  //just for demo, usually provided by DB!!
  const id = new Date().getDate();
  //try keep the payload small, for better user experience
  //for secret in production use long, complex and ungeussable string value!!
  const token = jwt.sign({ id, username }, process.env.JWT_SECRET, {expiresIn: '30d'});
  res.status(200).json({msg: 'user created', token: token})
}

const dashboard = async (req, res) =>{
    const luckyNumber = Math.floor(Math.random()*100)
    res.status(200).json({msg: 'Hello KJ', secret: `Here is your authorized data, your lucky number is ${luckyNumber}`})
}

module.exports = {
    login,
    dashboard
}