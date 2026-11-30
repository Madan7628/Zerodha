const {model}=require("mongoose");

const {holdingsSchema}=require("../schema/holdindsSchema");


const holdingModel=new model("holding",holdingsSchema);

module.exports=holdingModel;