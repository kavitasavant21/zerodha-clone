const {model}=require("mongoose");
const {PositionSchema}=require('../Schemas/PositionSchema');

const PositionModels=new model("position",PositionSchema);
module.exports={PositionModels};
