const client = require("./client");

async function init()
{
    await client.lpush('user-message', 1);
    await client.lpush('user-message', 2);
    await client.lpush('user-message', 3);
    await client.lpush('user-message', 4);
    await client.lpush('user-message', 5);
    // await client.blpop('user-message', 10);
    const user = await client.lrange("user-message", 0, -1);
    // console.log("User: ", user);
}

init();