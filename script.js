const productNames = ['Watches', 'Airpods', 'Powerbanks', 'Earpiece', 'Smartfans', 'Chargers', 'Vacuum Cleaner', 'MiFi', 'Smart Iron', 'Pouch', 'Smart Kettle']

// console.log(productNames);
// console.log(productNames.length);
// console.log(productNames[5]);
// console.log(productNames[productNames.length -1]);

// const showProducts = document.getElementById('display_products')
// showProducts.innerHTML = productNames

// for (i = 0; i < productNames.length; i++) {
//   console.log(productNames[i]);
// const showProducts = document.getElementById('display_products')
// showProducts.innerHTML += `<p>${productNames[i]}</p>`
// }

for (i = productNames.length - 1; i >= 0; i--) {
  console.log(productNames[i]);
  const showProducts = document.getElementById('display_products')
  showProducts.innerHTML += `<p>${productNames[i]}</p>`
}
