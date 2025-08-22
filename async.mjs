// Dylan's solution
// Importing database functions. DO NOT MODIFY THIS LINE.
import { central, db1, db2, db3, vault } from "./databases.mjs";

async function getUserData(id) {
  const dbs = {
    db1: db1,
    db2: db2,
    db3: db3
  };
  try {
    if (isNaN(id) || id == undefined) throw new Error(`Incorrect ID Input`);

    const centralReturn = await central(id);

    // const basicInfo = await dbs[centralReturn](id);

    // const secureInfo = await vault(id);

    //using Promise.all

    const [basicInfo, secureInfo] = await Promise.all ([dbs[centralReturn](id), vault(id)])

    return { id, ...basicInfo, ...secureInfo };

  } catch (err) {
    console.error(`❌ Error - ${err.message}`);
    process.exit(1);
  }
}

// getUserData(1).then(res => console.log(res));

//Another way of returning the result
// async function getData () {
//   let res = await getUserData(3)
//   console.log(res);
// }

// cooler way of presenting the data
console.log(await getUserData(3));


// Expected Outcome

// {
//     id: number,
//     name: string,
//     username: string,
//     email: string,
//     address: {
//     street: string,
//     suite: string,
//     city: string,
//     zipcode: string,
//     geo: {
//     lat: string,
//     lng: string
//     }
//     },
//     phone: string,
//     website: string,
//     company: {
//     name: string,
//     catchPhrase: string,
//     bs: string
//     }
//     }