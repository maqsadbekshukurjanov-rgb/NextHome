let btn = document.getElementById('btn');
let products = document.getElementById('products');

btn.addEventListener('click', () => {
  fetch('https://dummyjson.com/products')
    .then(res => res.json())
    .then(data => {
      products.innerHTML = data.products.map(product => `
        <img src="${product.thumbnail}" alt="rasm">
        <h3>${product.title}</h3>
        <p>${product.category}</p>
        <em>${product.rating}</em>
        <p>${product.stock}</p>
        <h4>${product.sku}</h4>
        <h2>$${product.price}</h2>
      `).join('');
    })
    .catch(err => console.error(err));
});
