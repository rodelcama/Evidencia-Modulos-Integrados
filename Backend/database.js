const mongoose = require('mongoose'); 
const URI = "mongodb+srv://rodelcama_db_user:Cc73190589@cluster0.4pvls2q.mongodb.net/?appName=Cluster0"; 
 mongoose.connect(URI)
     .then(db => console.log('DB is connected'))
     .catch(err => console.error(err));  
 module.exports = mongoose; 