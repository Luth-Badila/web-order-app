// async function loadData() {
//   const res = await fetch("/data");
//   const data = await res.json();

//   const tbody = document.getElementById("dataBody");
//   tbody.innerHTML = "";

//   data.forEach((item, index) => {
//     const tr = document.createElement("tr");
//     const foodsHTML = item.foods.map((food) => `${food.name} x${food.qty} (Rp${food.subtotal.toLocaleString()})`).join("<br>");

//     console.log(item.editing);

//     if (item.editing) {
//       tr.innerHTML = `
//       <td>${item.id}</td>
//       <td><input type="text" value="${item.name}" id="name-${index}" /></td>
//       <td><input value="${foodsHTML}" id="food-${index}"/></td>
//       <td><input type="date" value="${item.date}" id="date-${index}" /></td>
//       <td><input type="time" value="${item.time}" id="time-${index}" /></td>
//       <td><input type="text" value="${item.total}" id="total-${index}" /></td>
//       <td>
//           <button onclick="cancelEdit(${index})">Cancel</button>
//           <button onclick="saveItem(${index})">Save</button></td>
//       </td>
//       `;
//     } else {
//       tr.innerHTML = `
//         <td>${item.id}</td>
//         <td>${item.name}</td>
//         <td>${foodsHTML}</td>
//         <td>${item.date}</td>
//         <td>${item.time}</td>
//         <td>Rp${item.total.toLocaleString()}</td>
//         <td>
//           <button onclick="editItem(${index})">Edit</button>
//           <button onclick="deleteItem(${index})">Delete</button>
//         </td>
//       `;
//     }

//     // if (item.editing) {
//     //   tr.innerHTML = `
//     //         <td>${item.id}</td>
//     //         <td><input type="text" value="${item.name}" id="name-${index}"/></td>
//     //         <td><input value="${foodsHtml}" id="food-${index}"/></td>
//     //         <td><input type="date" value="${item.date}" id="date-${index}"/></td>
//     //         <td><input type="time" value="${item.time}" id="time-${index}"/></td>
//     //         <td><input type="text" value="${item.total}" id="total-${index}"/></td>
//     //         <td>
//     //             <button onclick="cancelEdit(${index})">Cancel</button>
//     //             <button onclick="saveItem(${index})">Save</button>
//     //         </td>
//     //               `;
//     // } else {
//     //   tr.innerHTML = `
//     //         <td>${item.id}</td>
//     //         <td>${item.name}</td>
//     //         <td>${foodsHtml}</td>
//     //         <td>${item.date}</td>
//     //         <td>${item.time}</td>
//     //         <td>Rp ${item.total.toLocaleString()}</td>
//     //         <td>
//     //           <button onclick= "editItem(${index})">Edit</button>
//     //           <button onclick= "deleteItem(${index})">Delete</button>
//     //           </td>
//     //         `;
//     // }

//     tbody.appendChild(tr);
//   });
// }

// async function editItem(index) {
//   await fetch(`/edit/${index}`, { method: "PUT" });
//   loadData();
// }

// // async function saveItem(index) {
// //   const res = await fetch("/data");
// //   const fetchData = await res.json();

// //   // const food = document.getElementById(`food-${index}`).value;
// //   const food = document.getElementById(`food-${index}`).value;
// //   const date = document.getElementById(`date-${index}`).value;
// //   const time = document.getElementById(`time-${index}`).value;
// //   const name = document.getElementById(`name-${index}`).value;

// //   let foodList = [];
// //   let total = 0;

// //   food.split("<br>").forEach((f) => {
// //     // contoh: "Ayam x2 (Rp20.000)"
// //     const match = f.match(/(.+?) x(\d+) \(Rp([\d.,]+)\)/);
// //     if (match) {
// //       const name = match[1].trim();
// //       const qty = parseInt(match[2]);
// //       const subtotal = parseInt(match[3].replace(/[.,]/g, ""));
// //       const price = subtotal / qty;
// //       total += subtotal;

// //       foodList.push({ name, price, qty, subtotal });
// //     }
// //   });

// //   // Object data yang sama kaya form submit
// //   const data = {
// //     id: fetchData[index].id,
// //     name: name,
// //     date,
// //     time,
// //     delivery: "dashboard",
// //     shipping: "ambil",
// //     distance: 0,
// //     foods: foodList,
// //     deliveryCost: 0,
// //     total,
// //   };

// //   await fetch(`/update/${index}`, {
// //     method: "PUT",
// //     headers: { "Content-Type": "application/json" },
// //     body: JSON.stringify(data),
// //   });

// //   loadData();
// // }

// async function saveItem(index) {
//   const res = await fetch("/data");
//   const fetchData = await res.json();

//   const foodRaw = document.getElementById(`food-${index}`).value;
//   const date = document.getElementById(`date-${index}`).value;
//   const time = document.getElementById(`time-${index}`).value;
//   const name = document.getElementById(`name-${index}`).value;
//   // // Parsing food (karena disimpan dalam format string "Ayam x2 (Rp20.000)")
//   let foodList = [];
//   let total = 0;

//   foodRaw.split("<br>").forEach((f) => {
//     // contoh: "Ayam x2 (Rp20.000)"
//     const match = f.match(/(.+?) x(\d+) \(Rp([\d.,]+)\)/);
//     if (match) {
//       const name = match[1].trim();
//       const qty = parseInt(match[2]);
//       const subtotal = parseInt(match[3].replace(/[.,]/g, ""));
//       const price = subtotal / qty;
//       total += subtotal;

//       foodList.push({ name, price, qty, subtotal });
//     }
//   });

//   // Object data yang sama kaya form submit
//   const data = {
//     id: fetchData[index].id,
//     name: name,
//     date,
//     time,
//     delivery: "dashboard",
//     shipping: "ambil",
//     distance: 0,
//     foods: foodList,
//     deliveryCost: 0,
//     total,
//   };

//   await fetch(`/update/${index}`, {
//     method: "PUT",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(data),
//   });

//   loadData();
// }

// async function cancelEdit(index) {
//   await fetch(`/cancel/${index}`, { method: "PUT" });
//   loadData();
// }

// async function deleteItem(index) {
//   if (confirm("Yakin ingin menghapus?")) {
//     await fetch(`/delete/${index}`, { method: "DELETE" });
//     loadData();
//   }
// }

// loadData();

async function loadData() {
  const res = await fetch("/data");
  const data = await res.json();

  const tbody = document.getElementById("dataBody");
  tbody.innerHTML = "";

  data.forEach((item, index) => {
    const tr = document.createElement("tr");
    const foodsHTML = item.foods.map((food) => `${food.name} x${food.qty} (Rp${food.subtotal.toLocaleString()})`).join("<br>");

    if (item.editing) {
      tr.innerHTML = `
      <td>${item.id}</td>
      <td><input type="text" value="${item.name}" id="name-${index}" /></td>
      <td><input value="${foodsHTML}" id="food-${index}"/></td>
      <td><input type="date" value="${item.date}" id="date-${index}" /></td>
      <td><input type="time" value="${item.time}" id="time-${index}" /></td>
      <td><input type="text" value="${item.total}" id="total-${index}" /></td>
      <td>
          <button onclick="cancelEdit(${index})">Cancel</button>
          <button onclick="saveItem(${index})">Save</button></td>
      </td>
      `;
    } else {
      tr.innerHTML = `
        <td>${item.id}</td>
        <td>${item.name}</td>
        <td>${foodsHTML}</td>
        <td>${item.date}</td>
        <td>${item.time}</td>
        <td>Rp${item.total.toLocaleString()}</td>
        <td>
          <button onclick="editItem(${index})">Edit</button>
          <button onclick="deleteItem(${index})">Delete</button>
        </td>
      `;
    }

    tbody.appendChild(tr);
  });
}

async function editItem(index) {
  await fetch(`/edit/${index}`, { method: "PUT" });
  loadData();
}
async function saveItem(index) {
  const res = await fetch("/data");
  const fetchData = await res.json();

  const foodRaw = document.getElementById(`food-${index}`).value;
  const date = document.getElementById(`date-${index}`).value;
  const time = document.getElementById(`time-${index}`).value;
  const name = document.getElementById(`name-${index}`).value;
  // // Parsing food (karena disimpan dalam format string "Ayam x2 (Rp20.000)")
  let foodList = [];
  let total = 0;

  foodRaw.split("<br>").forEach((f) => {
    // contoh: "Ayam x2 (Rp20.000)"
    const match = f.match(/(.+?) x(\d+) \(Rp([\d.,]+)\)/);
    if (match) {
      const name = match[1].trim();
      const qty = parseInt(match[2]);
      const subtotal = parseInt(match[3].replace(/[.,]/g, ""));
      const price = subtotal / qty;
      total += subtotal;

      foodList.push({ name, price, qty, subtotal });
    }
  });

  // Object data yang sama kaya form submit
  const data = {
    id: fetchData[index].id,
    name: name,
    date,
    time,
    delivery: "dashboard",
    shipping: "ambil",
    distance: 0,
    foods: foodList,
    deliveryCost: 0,
    total,
  };

  await fetch(`/update/${index}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  loadData();
}

async function cancelEdit(index) {
  await fetch(`/cancel/${index}`, { method: "PUT" });
  loadData();
}

async function deleteItem(index) {
  if (confirm("Yakin ingin menghapus?")) {
    await fetch(`/delete/${index}`, { method: "DELETE" });
    loadData();
  }
}

loadData();
