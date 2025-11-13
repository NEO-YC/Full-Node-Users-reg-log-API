let SchoolSchema= require('./schoolModel');




exports.create=async function(req,res) {
    try{
        let school=new SchoolSchema({
            name: req.body.name,
            address: req.body.address,
            principal: req.body.principal,
            studentcount: req.body.studentcount,
            establishedYear: req.body.establishedYear
        })

        let savedschool= await school.save();
        res.json(savedschool);
    } catch(err){
        res.status(500).json({error: err.message})
    }
    
}




exports.getAll=async function(req,res) {
    try{
        let school= await SchoolSchema.find();
        res.json(school);
    } catch(err){
        res.status(500).json({error: err.message})
    }
    
}



exports.getById=async function (req,res) {
    try{
        let school=await SchoolSchema.findById(req.params.id);
        res.json(school);
    } catch(err){
        res.status(500).json({error: err.message})
    }
    
}



exports.update=async function (req,res) {
    try{
        let school=await SchoolSchema.findByIdAndUpdate(req.params.id, req.body, {new:true});
        res.json(school);
    } catch(err){
        res.status(500).json({error:err.message})
    }
    
}


exports.delete=async function (req,res) {
    try{
        let school=await SchoolSchema.findByIdAndDelete(req.params.id);
        res.json(school);
    } catch(err){
        res.status(500).json({error: err.message});
    }
    
}