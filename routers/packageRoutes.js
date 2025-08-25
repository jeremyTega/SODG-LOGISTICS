const express = require('express')
const router = express.Router()

const {createPackage,addNewPackageDetails,getPackageDetailsByTrackingId} = require('../controllers/packageController')

router.post('/createpackage', createPackage)
router.post('/addPackegDetails', addNewPackageDetails)
router.post('/findPackage', getPackageDetailsByTrackingId)




module.exports = router;