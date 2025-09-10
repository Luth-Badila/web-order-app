const form = document.getElementById("orderForm");
const shippingOption = document.querySelectorAll(
  'input[name="shippingOption"]'
);
const jarakContainer = document.getElementById("jarakContainer");
const jarakInput = document.getElementById("jarak");

// Tampilkan jarak input jika dipilih opsi "diantar"
shippingOption.forEach((opt) => {
  opt.addEventListener("change", () => {
    if (opt.value === "diantar" && opt.checked) {
      jarakContainer.style.display = "block";
    } else {
      jarakContainer.style.display = "none";
    }
  });
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const checkedFoods = document.querySelectorAll('input[name="food"]:checked');
  const tanggal = document.querySelector("input[name='date']");
  const waktu = document.querySelector("input[name='time']");
  const nama = document.querySelector("input[name='name']");
  const pengiriman = document.querySelector('input[name="sendOption"]:checked');
  const pengantaran = document.querySelector(
    'input[name="shippingOption"]:checked'
  );

  console.log(checkedFoods);

  //  validasi
  if (
    checkedFoods.length === 0 ||
    !tanggal.value ||
    !waktu.value ||
    !nama.value ||
    !pengiriman ||
    !pengantaran ||
    (pengantaran.value === "diantar" && !jarakInput)
  ) {
    alert("Semua kolom harus diisi dan pilih minimal 1 makanan!");
    return;
  }

  let total = 0;
  let foodList = [];

  checkedFoods.forEach((food) => {
    const price = parseInt(food.dataset.price);
    const foodName = food.value;
    const qtyInput = document.querySelector(`input[name="qty-${foodName}"]`);
    const qty = parseInt(qtyInput.value) || 1;

    console.log(price, foodName, qtyInput);

    const subtotal = price * qty;
    total += subtotal;

    foodList.push({
      name: foodName,
      price,
      qty,
      subtotal,
    });
  });

  // perhitungan ongkir

  let ongkir = 0;
  if (pengantaran.value === "dianter") {
    const jarak = parseFloat(jarakInput.value);
    ongkir = jarak * 2000;
    total += ongkir;
  }

  const data = {
    name: nama.value,
    date: tanggal.value,
    time: waktu.value,
    delivery: pengiriman.value,
    shipping: pengiriman.value,
    distance: pengantaran.value === "diantar" ? jarakInput.value : 0,
    foods: foodList,
    deliveryCost: ongkir,
    total: total,
  };

  if (pengiriman.value === "dashboard") {
    await fetch("/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    alert(
      `Data dikirim ke Dashboard|\nTotal bayar: Rp${total.toLocaleString()}`
    );
    form.reset();
    jarakContainer.style.display = "none";
  } else if (pengiriman.value === "whatsapp") {
    let pesan = `Pesanan Makanan:\n- Atas Nama: ${data.name}\n- Tanggal: ${data.date}\n- Waktu: ${data.time}\n`;
    foodList.forEach((item) => {
      pesan += `- ${item.name} x${
        item.qty
      } = Rp${item.subtotal.toLocaleString()}`;
    });

    pesan +=
      pengantaran.value === "diantar"
        ? `- Ongkir (Jarak ${data.distance} km): Rp${ongkir.toLocaleString()}\n`
        : "";
    pesan += `- Total: Rp${total.toLocaleString()}`;

    const noWa = "6287754786544";
    window.open(
      `https:wa.me/${noWa}?text=${encodeURIComponent(pesan)}`,
      "_blank"
    );
    form.reset();
    jarakContainer.style.display = "none";
  }
});
