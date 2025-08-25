const express = require('express')
const router = express.Router()

const {createPackage,addNewPackageDetails,getPackageDetailsByTrackingId,seeAllPackage} = require('../controllers/packageController')

router.post('/createpackage', createPackage)
router.post('/addPackegDetails', addNewPackageDetails)
router.post('/findPackage', getPackageDetailsByTrackingId)
router.get('/seeAllPackage', seeAllPackage)




module.exports = router;