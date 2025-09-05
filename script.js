let Title = document.getElementById("hreoh1");
let text = document.getElementById("herop");
let main = document.getElementById("main");
let list = document.getElementById("list");
let move = document.querySelector(".moves");
let hero = document.querySelector(".hero");

let moves = [
  {
    id: 1,
    img: "pexels-falling4utah-1080953.jpg",
    head: "Move - 1",
    pargraf: "the the ht ppppppppppppppppppppnppppppppppppppppppppppppp",
  },
  {
    id: 2,
    img: "pexels-fotorik-11259333.jpg",
     head: "Move - 2",
    pargraf: "the the ht lllllllllllllllllllllllllllllllllllllllllllllllllll",
  },
  {
    id: 3,
    img: "pexels-geladelrosario-5504121.jpg",
      head: "Move - 3",
    pargraf: "the the ht oooooooooooooooooooooooooooooooooooooooooooooooooo",
  },
  {
    id: 4,
    img: "pexels-jeshoots-com-147458-1040160.jpg",
   head: "Move - 4",
    pargraf:
      "the the ht qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",
  },
  {
    id: 5,
    img: "pexels-kendrick-chen-823736810-20498904.jpg",
     head: "Move - 5",
    pargraf:
      "the the ht wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww",
  },
  {
    id: 6,
    img: "pexels-pavel-danilyuk-7234272.jpg",
      head: "Move - 6",
    pargraf:
      "the aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa ht ehtudjnfjknks",
  },
  {
    id: 7,
    img: "pexels-rpnickson-2659629.jpg",
      head: "Move - 7",
    pargraf: "the the ht sssssssssssssssssssssssssssssssssssssssssssssssss",
  },
  {
    id: 8,
    img: "pexels-yuraforrat-15327263.jpg",
      head: "Move - 8",
    pargraf: "the ppppppppppppppppppppppppppppppppppppp",
  },
  {
    id: 9,
    img: "pexels-tima-miroshnichenko-7991307.jpg",
      head: "Move - 9",
    pargraf:
      "the the ht nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn",
  },
];


moves.forEach((item) => {
  list.innerHTML += `
    <div class="move">
      <img src="${item.img}" onclick="changeMove(${item.id})" alt="${item.head}">
    </div>`;
});

function changeMove(id) {
  const moveItem = moves.find(m => m.id === id);
  main.style.backgroundImage = `url(${moveItem.img})`;
  Title.innerHTML = moveItem.head
  text.innerHTML = moveItem.pargraf

}
