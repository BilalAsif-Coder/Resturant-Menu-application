let restaurantMenu = [
  {
    title: "Omelette",
    category: "Breakfast",
    price: 250,
    description: "Fresh omelette with bread",
    image: "data:image/jpeg;base64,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"
},
  {
    title: "Paratha",
    category: "Breakfast",
    price: 180,
    description: "Crispy butter paratha",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF2uWZRSjHMCj8EpVDkV7FUHyk89aVJSpQWGGPYA92CQ&s=10"
  },
  {
    title: "Pancakes",
    category: "Breakfast",
    price: 350,
    description: "Soft pancakes with syrup",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtmPT5f6TfVMRjsemyLHTxkhbrkdiurq5So6CecdkJQA&s=10"
  },
  {
    title: "French Toast",
    category: "Breakfast",
    price: 300,
    description: "Golden French toast",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTPd5SmRfxnA5m9-o44wYCFACpBlo9yMFd8YaolRYXwQ&s=10"
  },
  {
    title: "Zinger Burger",
    category: "Lunch",
    price: 450,
    description: "Crispy chicken burger",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjRUrUmKq7OwHaH-Rfxdr7UWDYIbDVc832MFvbTvPL9g&s=10"
  },
  {
    title: "Chicken Biryani",
    category: "Lunch",
    price: 380,
    description: "Spicy chicken biryani",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcwyPXyWmjJgdVPcFeNOnEcpvcysb33SdC0Hc8FaNBvw&s=10"
  },{
title: "beef Biryani",
    category: "Lunch",
    price: 380,
    description: "Spicy beef biryani",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzBz7TLBf5T6r2b-baq1oFKNQ_W2aVUn3MuQV889RE8w&s=10"
  },
  {
    title: "Club Sandwich",
    category: "Lunch",
    price: 420,
    description: "Grilled club sandwich",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0MyfVW7bPtxlelyrT5EHGnJ3ihd4Mhf_EJu5IidXywg&s=10"
  },
  {
    title: "Chicken Shawarma",
    category: "Lunch",
    price: 350,
    description: "Juicy chicken shawarma",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi10ZNXFoa_ERF7SORytRfkcUNJgMILE5nqZu5lhx-HA&s=10"
  },
  {
    title: "Pizza",
    category: "Dinner",
    price: 900,
    description: "Cheesy pizza",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFZEDbMMODDvPufQCFRZgFYLGx_6ixRWPNt2kIKQf2vg&s=10"
  },
  {
    title: "Pasta",
    category: "Dinner",
    price: 700,
    description: "Creamy white sauce pasta",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTd_qqgfftpUG01AonjGahCL8UcowO-IX8FAo2KIJCSPA&s=10"
  },
  {
    title: "BBQ Chicken",
    category: "Dinner",
    price: 950,
    description: "Grilled BBQ chicken",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSo1yhKQkUoC23r8CbfPQypAHflvRQyfvPIexwuD7hT3g&s=10"
  },
  {
    title: "Steak",
    category: "Dinner",
    price: 1200,
    description: "Grilled beef steak",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyf-cZNJLvkfK5UuQvw1hYcvHi4-K5ie-6l6Kjw22CPQ&s=10"
  },
  {
    title: "Coffee",
    category: "Beverages",
    price: 250,
    description: "Hot coffee",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBdOmHPaF5iO3HKMNTL-9alpHVDJCPsOCDufVX6zf42A&s=10"
  },
  {
    title: "Tea",
    category: "Beverages",
    price: 150,
    description: "Fresh milk tea",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSqjWqlpv8XtYuXBiYMv9wob2L6ZN2F4wUvv8ZLhQycg&s=10"
  },
  {
    title: "Fresh Juice",
    category: "Beverages",
    price: 300,
    description: "Fresh orange juice",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvSVDjhUhLFO0A7lDLAn2Cl-Pughu1U9YZISAeJHw4Mw&s=10"
  },
  {
    title: "Lemonade",
    category: "Beverages",
    price: 220,
    description: "Cold lemonade",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ05g-5xPrRN-7P17ZE4gwGFZX2VXATO31UV_HJ67zgwA&s=10"
  }
];
let all = document.getElementById("all")
let Breakfast = document.getElementById("Breakfast")
let Lunch = document.getElementById("Lunch")
let Dinner = document.getElementById("Dinner")
let Beverages = document.getElementById("Beverages")
let seacrhInput = document.getElementById("seacrh-input")
let seacrhBtn = document.getElementById("seacrh-btn")
let cardsParent = document.getElementById("cards")



const cardHTML = (data) => {
    return `  <div class="card">
        <img src="${data.image}" alt="">
         <div class="card-info">
            <h3>${data.title}</h3>
            <p>${data.description}</p>
            <p>Prize : ${data.price}</p>
            <button>Add To Cart</button>
        </div>
    </div>`
}


 const searchHandler = () => {
   if (!seacrhInput.value.trim()) return alert("please fill the input...")
   let searchValue = seacrhInput.value
   let filteredItems = restaurantMenu.filter((item) => {
     if (
       item.title.toLowerCase().includes(searchValue.toLowerCase()) ||
       item.title.toLowerCase() == searchValue.toLowerCase()
     ) {
       return item;
     }
   })
   let cardsHTML = filteredItems.map((item) => {
     return cardHTML(item)
   })
   cardsParent.innerHTML = cardsHTML.join("");
 }
 
 
 seacrhBtn.addEventListener("click", searchHandler);







const menu = (category) => {
  let filteredItems = restaurantMenu.filter((item) => {
    if (category) {
      return item.category.toLowerCase() == category.toLowerCase();
    } else {
      return true;
    }
  });

 let cardsHTML =  filteredItems.map((item) => cardHTML(item))

 console.log(filteredItems);

cardsParent.innerHTML = cardsHTML.join(" ")
};

all.addEventListener("click", () => menu());
Lunch.addEventListener("click", () => {
    menu("Lunch");
});
Breakfast.addEventListener("click", () => menu("Breakfast"));
Beverages.addEventListener("click", () => {
  menu("Beverages");
});
Dinner.addEventListener("click", () => {
    menu("Dinner");
});


menu()



