const express = require("express");
const router = express.Router();

const IndividualDonation = require("../models/IndividualDonation");
const OrganizationDonation = require("../models/OrganizationDonation");


// Landing Page
router.get("/", (req,res)=>{
  res.render("index");
});


// Donation Form
router.get("/donate",(req,res)=>{
  const type = req.query.type;
  res.render("donate",{type});
});


// Individual Donation
router.post("/donate/individual", async (req,res)=>{

  try{

    const foodItems = req.body.foodName.map((name,i)=>({
      foodName: name,
      quantity: req.body.quantity[i],
      storage: req.body.storage[i]
    }));

    const donation = new IndividualDonation({

      fullName: req.body.fullName,
      email: req.body.email,
      mobile: req.body.mobile,
      address: req.body.address,

      pickupMethod: req.body.pickupMethod,

      cookingDate: req.body.cookingDate,
      useBeforeDate: req.body.useBeforeDate,

      foodItems: foodItems

    });

    await donation.save();

    res.render("success");

  }catch(err){

    console.error(err);
    res.send("Error saving individual donation");

  }

});


// Organization Donation
router.post("/donate/organization", async (req,res)=>{

  try{

    const foodItems = req.body.foodName.map((name,i)=>({
      foodName: name,
      quantity: req.body.quantity[i],
      storage: req.body.storage[i]
    }));

    const donation = new OrganizationDonation({

      organizationName: req.body.organizationName,
      email: req.body.email,
      mobile: req.body.mobile,
      address: req.body.address,

      pickupMethod: req.body.pickupMethod,

      cookingDate: req.body.cookingDate,
      useBeforeDate: req.body.useBeforeDate,

      foodItems: foodItems

    });

    await donation.save();

    res.render("success");

  }catch(err){

    console.error(err);
    res.send("Error saving organization donation");

  }

});

module.exports = router;