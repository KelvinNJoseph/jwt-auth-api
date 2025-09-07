//check username, password on post(login) request
//if exist create new JWT
//send back to front-end

//setup authentication so only the request qith JWT can access the dashboard




const login = async(req, res) =>{
   
    res.send('Fake Login/Register/Singup Route');
}

const dashboard = async (req, res) =>{
    const luckyNumber = Math.floor(Math.random()*100)
    res.status(200).json({msg: 'Hello KJ', secret: `Here is your authorized data, your lucky number is ${luckyNumber}`})
}

module.exports = {
    login,
    dashboard
}