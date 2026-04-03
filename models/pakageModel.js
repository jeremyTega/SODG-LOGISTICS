const mongoose = require("mongoose")

const packageSchema = new mongoose.Schema({
    trackingId:{type:String},
    name:{type:String}
})
const packageModel = mongoose.model("package", packageSchema)
module.exports = packageModel