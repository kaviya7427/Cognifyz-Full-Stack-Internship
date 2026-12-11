const express = require("express");
const fs = require("fs");
const NodeCache = require("node-cache");

const router = express.Router();

const cache = new NodeCache({ stdTTL:60 });

router.get("/", (req,res)=>{

    const cached = cache.get("notes");

    if(cached){
        return res.json({
            source:"Cache",
            data:cached
        });
    }

    const notes = JSON.parse(fs.readFileSync("./data/notes.json"));

    cache.set("notes",notes);

    res.json({
        source:"File",
        data:notes
    });

});

router.post("/",(req,res)=>{

    const notes = JSON.parse(fs.readFileSync("./data/notes.json"));

    notes.push(req.body);

    fs.writeFileSync("./data/notes.json",JSON.stringify(notes,null,2));

    cache.del("notes");

    res.json({
        message:"Note Added Successfully"
    });

});

module.exports = router;