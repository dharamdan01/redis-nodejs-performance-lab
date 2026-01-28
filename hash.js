const client = require("./client");

// Set hash
async function init() {
  await client.hSet("user:1", {
    name: "Dharam",
    role: "Frontend Developer",
    skills: "React, Node",
  });

  // Get single field
  const name = await client.hGet("user:1", "name");

  // Get full hash
  const user = await client.hGetAll("user:1");

  console.log(name);
  console.log(user);

  await client.quit();
}

init();
