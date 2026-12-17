// Direct MongoDB read, independent of Express
const mongoose = require('mongoose');
async function verify(){
 await mongoose.connect('mongodb://127.0.0.1:27017/AbhimanWeek5DB');
 const db=mongoose.connection.db;
 const rows=await db.collection('personCollection').find({}, {projection:{_id:0,__v:0}}).sort({salary:1,name:1}).toArray();
 console.log(db.databaseName + '.personCollection | Documents: ' + rows.length);
 console.table(rows);
}
verify().catch(console.error).finally(()=>mongoose.disconnect());
