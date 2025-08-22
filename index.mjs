// Importing database functions. DO NOT MODIFY THIS LINE.
import { central, db1, db2, db3, vault } from "./databases.mjs";

async function getUserData(id) {
  const dbs = {
    db1: db1,
    db2: db2,
    db3: db3
  };
// My solution
if (id < 1 || id > 10 || typeof id !== "number") {
    console.log ("Wrong Id range or type");
    return null;
} 
    //find out in which database we can get the user data
    const resultDb = await central(id);
    console.log(resultDb);
//Steps
// find out user basic information from the specific database
    //   const resultUser = await dbs[resultDb](id);
// find the personal data for the user from the vault       
        //   const userData = await vault(id);
//Alternatively, we can use Promise.all to combine them
    const [resultUser, userData] = await Promise.all([dbs[resultDb](id), vault(id)]);
    console.log(resultUser);
    console.log(userData);

    return {id, resultDb, resultUser, userData};
}
  

getUserData(10);


// it's incomplete, but at least a start