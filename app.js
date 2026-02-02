const tg = window.Telegram.WebApp;
tg.expand();

const menu = [
  {
    name: "Стейк",
    desc: "Говядина medium",
    price: 1800,
    img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
  },
  {
    name: "Паста Карбонара",
    desc: "Итальянская классика",
    price: 950,
    img: "https://images.unsplash.com/photo-1525755662778-989d0524087e"
  }
];

const menuDiv = document.getElementById("menu");

menu.forEach(item => {
  menuDiv.innerHTML += `
    <div class="card menu-item">
      <img src="${item.img}">
      <div>
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <b>${item.price} ₽</b>
      </div>
    </div>
  `;
});

function reserve() {
  const data = {
    name: name.value,
    phone: phone.value,
    date: date.value,
    time: time.value,
    guests: guests.value
  };

  tg.sendData(JSON.stringify(data));
  tg.showAlert("Бронь отправлена!");
}
