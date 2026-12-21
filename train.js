console.log("train.js is running...");

// function countLetter(letter, word) {

//     let count = 0;

//     for (let i = 0; i < word.length; i++) {
//         if (word[i] === letter) {
//             count++;
//         }
//     }

//     console.log(`The letter "${letter}" appears ${count} times in the word "${word}".`);

//     return count;
// }

// function countDigits(str) {
//     let count = 0;

//     for (let i = 0; i < str.length; i++) {
//         if (str[i] >= '0' && str[i] <= '9') {
//             count++;
//         }
//     }

//     return count;
// }

//MITASK-C
// function checkContent(str1, str2) {
//     if (str1.length !== str2.length) {
//         return false;
//     }

//     return str1.split("").sort().join("") ===
//            str2.split("").sort().join("");
// }

// console.log(checkContent("mitgroup", "gmtiprou")); // true
// console.log(checkContent("hello", "world"));      // false

// class Shop {
//     constructor(non, lagmon, cola) {
//       this.non = non;
//       this.lagmon = lagmon;
//       this.cola = cola;
//     }

//     qoldiq() {
//       console.log(
//         `Hozir ${new Date().toLocaleTimeString()} da ${this.non}ta non, ${this.lagmon}ta lagmon va ${this.cola}ta cola mavjud!`
//       );
//     }

//     sotish(mahsulot, soni) {
//       if (this[mahsulot] !== undefined && this[mahsulot] >= soni) {
//         this[mahsulot] -= soni;
//         console.log(
//           `Hozir ${new Date().toLocaleTimeString()} da ${soni}ta ${mahsulot} sotildi!`
//         );
//       } else {
//         console.log("Mahsulot yetarli emas yoki bunday mahsulot mavjud emas!");
//       }
//     }

//     qabul(mahsulot, soni) {
//       if (this[mahsulot] !== undefined) {
//         this[mahsulot] += soni;
//         console.log(
//           `Hozir ${new Date().toLocaleTimeString()} da ${soni}ta ${mahsulot} qabul qilindi!`
//         );
//       } else {
//         console.log("Bunday mahsulot mavjud emas!");
//       }
//     }
//   }

//   const shop = new Shop(4, 5, 2);

//   shop.qoldiq();
//   shop.sotish("non", 1);
//   shop.qabul("cola", 3);

//E-TASK
// function getReverse(str) {
//   return str.split("").reverse().join("");
// }

// console.log(getReverse("hello"));

//F-TASK
// function findDoublers(str) {
//   for (let i = 0; i < str.length; i++) {
//       if (str[i] !== str[i + 1] && str.slice(0, i).includes(str[i])) {
//           return true;
//       }
//   }
//   return false;
// }

// console.log(findDoublers("hello")); // true
// console.log(findDoublers("world")); // false
// console.log(findDoublers("apple")); // true
// console.log(findDoublers("abcda")); // true

//MITASK-K


// function countVowels(str) {
//   let count = 0;
//   let vowels = "aeiou";

//   for (let i = 0; i < str.length; i++) {
//       if (vowels.includes(str[i].toLowerCase())) {
//           count++;
//       }
//   }

//   return count;
// }

// console.log(countVowels("STRING")); // 1
// console.log(countVowels("hello"));  // 2
// console.log(countVowels("javascript")); // 3


// MITASK-L

function reverseSentence(str) {
  return str
      .split(" ")
      .map(word => word.split("").reverse().join(""))
      .join(" ");
}

console.log(reverseSentence("we like coding!"));


//console.log(countDigits("ad2a54y79wet0sfgb9")); // 7rsrs
// console.log(countLetter("e", "engineer")); // 3

// console.log("Jack Ma: maslahatlari");

// const List = [
//     "yaxshi talaba bo'ling", // 0-20
//     "to'g'ri boshliq tanlang va ko'proq xato qiling", // 20-30
//     "o'zingizga ishlashingizni boshlang", // 30-40
//     "siz kuchli bo'lgan narsalarni qiling", // 40-50
//     "yoshlarga investitsiya qiling", // 50-60
//     "endi dam oling, foydasi yo'q endi" // 60
// ];

// // Callback function
// function maslahatBering(a, callback) {
//     if (typeof a !== 'number') callback("Insert a number", null);
//     else if (a <= 20) callback(null, List[0]);
//     else if (a > 20 && a <= 30) callback(null, List[1]);
//     else if (a > 30 && a <= 40) callback(null, List[2]);
//     else if (a > 40 && a <= 50) callback(null, List[3]);
//     else if (a > 50 && a <= 60) callback(null, List[4]);
//     else {
//         setTimeout(() => {
//             callback(null, List[5]);
//         }, 5000);

//     }

// }

// console.log("Passed here 0");
// maslahatBering(61, (err, data) => {
//     if (err) console.log('ERROR:', err);
//     console.log('Maslahat:', data);
// });

// console.log("Passed here 1");

// async function
// async function maslahatBering(a) {
//     if (typeof a !== 'number') throw new Error("Insert a number");
//     else if (a <= 20) return  List[0];
//     else if (a > 20 && a <= 30) return List[1];
//     else if (a > 30 && a <= 40) return List[2];
//     else if (a > 40 && a <= 50) return List[3];
//     else if (a > 50 && a <= 60) return List[4];
//     else {
//         return new Promise((resolve, reject) => {
//             setInterval(() => {
//                 resolve(List[5]);
//             }, 1000);
//         });
//         // setTimeout(() => {
//         //     callback(null, List[5]);
//         // }, 5000);

//     }

// }

// then/catch
// console.log("Passed here 2");
// maslahatBering(61)
//     .then(data => console.log('Maslahat:', data))
//     .catch(err => console.log('ERROR:', err));

// console.log("Passed here 3");

// asnc/await
//  async function run() {
// //     try {
// //         let data = await maslahatBering(61);
// //         console.log('Maslahat:', data);
//         data = await maslahatBering(65);
//         console.log('Maslahat:', data);
// //        data = await maslahatBering(35);
// //     console.log('Maslahat:', data);
// //         data = await maslahatBering(45);
// //         console.log('Maslahat:', data);
// //         data = await maslahatBering(55);
// //         console.log('Maslahat:', data);
// //         data = await maslahatBering(15);
// //         console.log('Maslahat:', data);
// //     } catch (err) {
// //         console.log('ERROR:', err);
// //     }
//  }
//  run();
