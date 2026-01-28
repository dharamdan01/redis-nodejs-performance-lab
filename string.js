const client = require("./client");

async function init()
{
    // await client.set('user:10', 'Hamza');
    // await client.expire('user:10', 5);
    const user = await client.get('user:10');
    console.log("User: ", user);
}

init();