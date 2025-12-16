const express = require('express');
const router = express.Router();
const Person = require('../models/person');
const { findByIdAndUpdate } = require('../models/MenuItem');



router.post('/', async (req, res) => {
  try {
    const data = req.body;
    const newPerson = new Person(data);
    const response = await newPerson.save();
    console.log('data saved');
    res.status(201).json(response);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// get method to grt the person 
router.get('/',async (req,res)=>{
    try {
        const data =  await Person.find();
        console.log('data fetchedd');
        res.status(201).json(data);
    } catch (error) {
            console.log(error);
            res.status(500).json({ error: 'Internal server error' });

    }
})
router.get('/:workType', async (req, res) => {
    try {
        const workType = req.params.workType;
        if (workType === 'waiter' || workType === 'chef' || workType === 'owner') {
            const response = await Person.find({ work: workType });
            res.status(200).json(response);
        } else {
            res.status(400).json({ error: 'invalid workType' });
        }
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'internal server error' });
    }
});

// //// PUT METHOD//////////////////////
router.put('/:id', async (req,res)=>{
    try {
        const personId = req.params.id;
        const updatepersonData = req.body;
        const response = await Person.findByIdAndUpdate(personId,updatepersonData,{
            //  resonse has two state  before update aand after update 
            new:true, /// return updated document 
            runValidators:true, // run mongoose validation
        })
        if(!response){
            res.status(404).json({error:'person not found'})
        }
        console.log("data updated");
        res.status(200).json(response);
        
    } catch (error) {
         console.log(error);
         res.status(500).json({ error: 'internal server error' }); 
    }
})

/////  delete method
router.put('/:id',async(req,res)=>{
    try {
    const personId = req.params.id; // enter the id of the of the url parmeter
    // assuming you have a person model
    const response = await Person.findByIdAndDelete(personId);
            if(!response){
            res.status(404).json({error:'person not found'})
        }
          console.log("data deleted");
        res.status(200).json({'message':"data deleteed successfully"});
    } catch (error) {
         console.log(error);
         res.status(500).json({ error: 'internal server error' }); 
    }
})


module.exports = router;


