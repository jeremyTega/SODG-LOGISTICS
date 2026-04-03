const express = require('express')
const router = express.Router()

const {createPackage,addNewPackageDetails,getPackageDetailsByTrackingId,seeAllPackage,deletePackage} = require('../controllers/packageController')
const sendMessage = require('../controllers/sendMessage')


router.post('/createpackage', createPackage)
router.post('/addPackegDetails', addNewPackageDetails)
router.post('/findPackage', getPackageDetailsByTrackingId)
router.get('/seeAllPackage', seeAllPackage)
router.delete('/deletePackage', deletePackage)

router.post('/sendMessage', sendMessage)


module.exports = router;