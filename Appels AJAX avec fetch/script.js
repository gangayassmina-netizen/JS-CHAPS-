// script.js
// fetch('https://jsonplaceholder.typicode.com/posts/1')
//   .then(response => response.json())
//   .then(data => {
//     console.log("Données reçues :", data);
//   })
//   .catch(error => {
//     console.error("Erreur lors de la récupération :", error);
//   });


fetch('https://jsonplaceholder.typicode.com/posts/1') 
// fetch = دالة كتجيب البيانات من API

  .then(response => response.json())
// then = من بعد ما ينجح الطلب
// response = الجواب الخام اللي جا من API
// response.json() = نحولوه لكائن JSON

  .then(data => {
// data = البيانات الجاهزة للاستعمال

    console.log("Données reçues :", data);
// console.log = نعرضو البيانات في الكونسول
  })

  .catch(error => {
// catch = إلا وقع خطأ
// error = تفاصيل الخطأ

    console.error("Erreur lors de la récupération :", error);
// console.error = نعرضو الخطأ في الكونسول
  });
