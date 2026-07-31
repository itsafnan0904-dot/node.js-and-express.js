const fs = require("fs")

fs.writeFile("message.txt" , "helllo kia hal hai" , (err) => {
  if (err) throw err;
  console.log("main bhi theek hon or sonao kia hal hai");
});


fs.readFile('message.txt', "utf8" ,  (err, data) => {
  if (err) throw err;
  console.log(data);
}); 