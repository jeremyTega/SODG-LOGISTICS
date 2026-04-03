const mongoose = require("mongoose")

const packageSchema = new mongoose.Schema({
    trackingId:{type:String},
    comment:{type: String},
    location:{type: String},
    date:{type: String }
})
const loctionModel = mongoose.model("details", packageSchema)
module.exports = loctionModel