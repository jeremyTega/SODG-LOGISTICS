const packageModel = require('../models/pakageModel')
const packageDetails = require('../models/packageDetails')



function generateTrackingNumber() {
    // Generate a 16-digit random number (left part)
    const leftPart = Array.from({ length: 16 }, () =>
        Math.floor(Math.random() * 10) // random digit 0–9
    ).join('');

    // Generate the right part: 2 letters + 4 alphanumeric characters
    const letters = Array.from({ length: 2 }, () =>
        String.fromCharCode(65 + Math.floor(Math.random() * 26)) // A–Z
    ).join('');

    const alphanumeric = Array.from({ length: 4 }, () => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        return chars.charAt(Math.floor(Math.random() * chars.length));
    }).join('');

    return `${leftPart}-${letters}${alphanumeric}`;
}



const createPackage = async (req, res) => {
    try {
        const {name } = req.body;
       
        const trackingNo = generateTrackingNumber();

        const newPackage = new packageModel({
            trackingId: trackingNo,
             name
        });

        await newPackage.save();

        res.status(200).json({ message: "Package created successfully", package: newPackage });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const addNewPackageDetails = async (req, res) => {
    try {
        const { id, comment, location, date } = req.body;
        let upperId = id.toUpperCase()
        const findPackage = await packageModel.findOne({trackingId:upperId})
        if(!findPackage){
            return res.status(404).json({message:"package not found"})
        }
      
        const newPackageDetails = new packageDetails({
            trackingId:upperId,
            comment,
            location,
            date
        });

        await newPackageDetails.save();

        res.status(200).json({ message: "new package saved successfully", package: newPackageDetails });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const getPackageDetailsByTrackingId = async (req, res) => {
  try {
    const trackingId = req.query.trackingId || req.body.trackingId || req.params.trackingId;

    if (!trackingId) {
      return res.status(400).json({ message: "Tracking ID is required" });
    }

    const upperTrackingId = trackingId.toUpperCase();

    const packageDetailsList = await packageDetails.find({ trackingId: upperTrackingId });

    if (packageDetailsList.length === 0) {
      return res.status(404).json({ message: "No package details found for this tracking number" });
    }

    res.status(200).json({ packageDetails: packageDetailsList });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const seeAllPackage = async (req, res) =>{
    try {
        const allPackage = await packageModel.find()
        res.status(200).json({message:"successful", allPackage})
        
    } catch (error) {
       res.status(500).json({ message: error.message }); 
    }
}
const deletePackage = async (req, res) => {
  try {
    const { trackingId } = req.body;

    if (!trackingId) {
      return res.status(400).json({ message: "Tracking ID is required" });
    }

    const upperTrackingId = trackingId.toUpperCase();

    
    const deletedPackage = await packageModel.findOneAndDelete({ trackingId: upperTrackingId });

    
    const deletedDetails = await packageDetails.deleteMany({ trackingId: upperTrackingId });

    if (!deletedPackage) {
      return res.status(404).json({ message: "Package not found" });
    }

    res.status(200).json({
      message: "Package and related details deleted successfully",
      deletedPackage,
      deletedDetailsCount: deletedDetails.deletedCount
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




module.exports={
    createPackage,
    addNewPackageDetails,
    getPackageDetailsByTrackingId,
    seeAllPackage,
    deletePackage
}
