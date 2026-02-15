const Cart = [
  {
    item_name: "rice",
    price: 300,
    quantity: 2,
  },
  {
    item_name: "chocolate",
    price: 100,
    quantity: 3,
  },
  {
    item_name: "oil",
    price: 500,
    quantity: 1,
  },
];
let totalbill = 0;
let disscountapplyed = 0;
let ismember = true;
let taxadded = 0;
// let totalbill; 
let finalamount;
//  Calculate total bill

const clactotalbill = (Cart) => {
   
  Cart.map((curtcart) => {
    const { price, quantity } = curtcart;
    totalbill = totalbill + price * quantity;
  });
  return totalbill;
};

// Apply discount rules

const applydis = (totalbill) => {
  if (totalbill > 1000) {
    totalbill -= totalbill * 0.1;
    disscountapplyed = disscountapplyed + 10;
  } else if (totalbill > 500) {
    totalbill -= totalbill * 0.05;
    disscountapplyed = disscountapplyed + 5;
  }
  return totalbill;
};

// membership

const membership = () => {
  if (ismember) {
    totalbill -= totalbill * 0.05;
    disscountapplyed = disscountapplyed + 5;
  }
  return totalbill;
};

// Add tax

const calctax = (totalbill) => {
  if (totalbill > 1000) {
    totalbill += totalbill * 0.18;
    taxadded += 18;
  } else {
    totalbill += totalbill * 0.12;
    taxadded += 12;
  }
  return totalbill;
};
// totalbill = calctax(totalbill);

// Print final summary
const finalsummary = () => {
  totalbill = clactotalbill(Cart);
  finalamount = totalbill;
  totalbill = applydis(totalbill);
  totalbill = membership();
  // debugger;
  totalbill = calctax(totalbill);

  console.log("actualamount:" + finalamount);
  console.log("disscount applyed:" + disscountapplyed);
  console.log("tax added:" + taxadded);
  console.log("totalamount is:" + totalbill);
};
finalsummary();
