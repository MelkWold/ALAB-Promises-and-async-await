// Dylan's solution
function getUserData(id) {
    const dbs = {
      db1: db1,
      db2: db2,
      db3: db3,
    };
  
    return central(id)
      .then((dbValue) => Promise.all([dbs[dbValue](id), vault(id)]))
      .then(([basicInfo, secureInfo]) => ({ id, ...basicInfo, ...secureInfo }))
      .catch((err) => console.error(`❌ Error - ${err.message}`));
  }
