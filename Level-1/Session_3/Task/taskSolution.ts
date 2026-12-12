/* ============================================
   Am Farouk's Koshary Cart Goes Digital
   Solution file 
============================================ */

// ---------- 1️⃣ Sync vs Async — Why Bother? ----------

// Blocking version
function cookRice(){
   console.log("Rice Starting...");
   for(let i = 0; i < 1000000000; i++){}
   console.log("Rice done!");
}
cookRice();
console.log("Am Farouk yells at the next customer"); // This line will only run after the rice is done cooking
//because the function is synchronous.



// Non-blocking version
function cookRiceAsync(){
   console.log("Rice Starting...");
   setTimeout(() => {
      console.log("Rice done!");
   }, 500);
}
cookRiceAsync();
console.log("Am Farouk yells at the next customer"); // This line will run immediately after the rice starts cooking
//because the function is synchronous.


// ---------- 2️⃣ Callbacks — The Rice Guy Finally Calls Back ----------
function orderRice(callback: (message: string) => void){
   console.log("Calling the rice supplier...");
   setTimeout(callback, 1000, "Rice delivered!");
}
orderRice((message: string) => {
  console.log(message);
});
console.log("Am Farouk keeps serving customers while waiting");






// ---------- 3️⃣ Promises — Promising the Customer Their Order ----------
let koshariOrder = new Promise((resolve) => {
   setTimeout(() => {
      resolve("Order ready! 🍝");
   }, 2000);
});
koshariOrder.then((message) => {
   console.log(message);
}).catch(() => {
   console.log("The police captured Am Farouk for selling koshary without a license!");
});

let sauceOrder = new Promise((resolve, reject) => {reject("We're out of da2a!");});
sauceOrder.then((message) => {
   console.log(message);
}).catch((error) => {
   console.log(error);
});

// ---------- 4️⃣ Promise Chaining — The Full Order Pipeline ----------
function getRice() {
   return new Promise<string>((resolve) => {
      setTimeout(() => {
         resolve("Rice ready");
      }, 1000);
   });
}

function getChickpeas(rice: string) {
   return new Promise<string>((resolve) => {
      setTimeout(() => {
         resolve(`Chickpeas ready, ${rice}`);
      }, 1000);
   });
}

function getSauce(chickpeas: string) {
   return new Promise<string>((resolve) => {
      setTimeout(() => {
         resolve(`Sauce added, ${chickpeas}`);
      }, 1000);
   });
}

getRice()
   .then((rice) => {
      return getChickpeas(rice);
   })
   .then((chickpeas) => {
      return getSauce(chickpeas);
   })
   .then((order) => {
      console.log(order);
   }).catch(() => {
      console.log("The police captured Am Farouk for selling koshary without a license!");
   });

// ---------- 5️⃣ Async/Await — Am Farouk Learns to Chill ----------
async function makeKoshary() {
   try {
      const rice = await getRice();
      const chickpeas = await getChickpeas(rice);
      const order = await getSauce(chickpeas);
      console.log(order);
   } catch (error) {
      console.log("The police captured Am Farouk for selling koshary without a license!");
   }
}
makeKoshary();
