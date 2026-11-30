const {model}=require("mongoose");

const {ordersSchema}=require("../schema/ordersSchema");


const ordersModel=new model("orders",ordersSchema);

module.exports=ordersModel;