const express = require("express");
const router = express.Router();

const { askAI } = require("../utils/ai");   // 👈 TOP PAR IMPORT

router.post("/bfhl", async (req, res) => {  // 👈 ASYNC VERY IMPORTANT

    try {

        const body = req.body;
        let data;

        if(body.fibonacci !== undefined){
            data = "fibonacci logic";
        }

        else if(body.prime !== undefined){
            data = "prime logic";
        }

        else if(body.lcm !== undefined){
            data = "lcm logic";
        }

        else if(body.hcf !== undefined){
            data = "hcf logic";
        }

        // ⭐⭐⭐ YEH LINE YAHA LIKHNI HAI ⭐⭐⭐
        else if(body.AI !== undefined){
            data = await askAI(body.AI);
        }

        else{
            return res.status(400).json({
                is_success:false,
                message:"Invalid key"
            });
        }

        res.status(200).json({
            is_success:true,
            official_email:"YOUR_CHITKARA_EMAIL",
            data:data
        });

    } catch(err){

        res.status(500).json({
            is_success:false,
            error:err.message
        });
    }

});

module.exports = router;
