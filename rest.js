const express = require("express");
const app = express();
const PORT = 6001;

const menu = [
    { id: 1,
      name:  "Jollof rice",
      price: 2500
    },
    
    { id: 2,
      name: "Fried rice",
      price: 3000
    },

    { id: 3,
      name: "Chicken",
      price: 2000
    },
];

app.get("/", function(req, res) {
    res.send("Weelcome to Delicious Restaurant");
});

app.get("/menu", function(req, res) {
    res.json(menu);
});

app.get("/menu/:id", function(req, res) {
    const id = Number(req.params.id);
    const item = menu.find(function(food) {
        return food.id === id;
        });

        if(!item) {
            return res.status(404).json({ error: "item not found"});
        }
        res.json(item); 
});

app.get("/about", function(req, res) {
    res.json({
        name:  "Delicious Restaurant",
        location: "Lagos, Nigeria",
        hours: "9am - 10pm",
    });
});

app.listen(PORT, function() {
    console.log(`Server running on port ${PORT}`);
});
