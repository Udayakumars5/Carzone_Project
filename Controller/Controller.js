const model = require('../Model/Model')

exports.create = async (req,res) => {
    try{
        const{Username,Email,Password} = req.body
        const Doc = new model({Username,Email,Password})
        await Doc.save()
        return res.json({Message:"Doc Created", Doc})
    }
    catch(err){
        return res.json({Message:err.Message})
    }
}


  

