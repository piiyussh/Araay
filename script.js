document.getElementById("btn").addEventListener("click", () => {
  PromiseAPI1().then((res1) => {
    if (res1) {
      return PromiseAPI2();
    }
  }).then((res2) => {
    if (res2) {
      return PromiseAPI3();
    }
  });
});


function PromiseAPI1() {
  return new Promise((resolve) => {
    setTimeout(() => {
      fetch("https://dummyjson.com/posts")
        .then(res => res.json())
        .then(data => {
          displayData(data.posts, "Posts");
          resolve(true);
        });
    }, 1000);
  });
}


function PromiseAPI2() {
  return new Promise((resolve) => {
    setTimeout(() => {
      fetch("https://dummyjson.com/products")
        .then(res => res.json())
        .then(data => {
          displayData(data.products, "Products");
          resolve(true);
        });
    }, 2000);
  });
}


function PromiseAPI3() {
  return new Promise((resolve) => {
    setTimeout(() => {
      fetch("https://dummyjson.com/todos")
        .then(res => res.json())
        .then(data => {
          displayData(data.todos, "Todos");
          resolve(true);
        });
    }, 3000);
  });
}


function displayData(items, title) {
  let html = `<h2>${title}</h2><table><tr>`;

  for (let key in items[0]) {
    html += `<th>${key}</th>`;
  }

  html += `</tr>`;

  items.forEach(obj => {
    html += `<tr>`;
    for (let key in obj) {
      html += `<td>${obj[key]}</td>`;
    }
    html += `</tr>`;
  });

  html += `</table>`;

  document.getElementById("output").innerHTML += html;
}
