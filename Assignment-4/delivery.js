// BASE FARE CALCULATION
let user = "mukhesh";
let ridedistance = 18;
let rideduration = 35;
let waitingtime = 8;
let discountprice = 0;
let ispeekhour = true;
let premiummember = true;
let rating = 4.8;
let walletBalance = 1500;
let weeklyRides = [12, 8, 25, 5, 30];

console.log("user:" + user);

const calbaseprice = () => {
  let baseprice = 50;
  let fairfee = baseprice + ridedistance * 12 + rideduration * 2;
  return fairfee;
};
let totalamount = calbaseprice();
console.log("fare amount is :" + totalamount);

// SURGE PRICE
const surgeprice = () => {
  if (ispeekhour) {
    surgeamount = totalamount * 1.5 - totalamount;
    if (ridedistance > 20) {
      surgeamount = totalamount + totalamount * 0.1;
    }
    console.log("surge applyed:yes");
  } else {
    console.log("surge applyed:no");
  }
  return surgeamount;
};
suramount = surgeprice();
// console.log("surge price is:" + suramount);

//WAITING CHARGES
const waitintcharge = () => {
  let freetime = 5;
  if (waitingtime > freetime) {
    charge = (waitingtime - freetime) * 3;
  }
  return charge;
};
let waitingfee = waitintcharge();
console.log("waiting charge:" + waitingfee);
let finalamount = totalamount + surgeamount + waitingfee;
// console.log("total fee:" + finalamount);

// PREMIUMM USER DISCOUNT
let finalfare = 0;
let totalprice =0;
let maxdiscount = finalamount * 0.2;

const premiumuserdis = () => {
  if (premiummember) {
    discount = totalamount * 0.1;
    discountprice += 10;

    if (finalamount > 1000) {
      discount = discount + totalamount * 0.05;
      discountprice += 5;
    }
  }
  return discount;
};
let finaldiscount = premiumuserdis();
console.log("disscountapplyed:" + discountprice + "%");

if (finaldiscount < maxdiscount) {
  totalprice = finalamount - finaldiscount;
}
console.log("totalprice is:" + totalprice);

// let totalprice = finalamount - finaldiscount;
// console.log("totalprice is:" + totalprice);

// DRIVER BONUS
const driverbonus = () => {
  let bonusprice = 0;
  let extradistance = 0;
  let peekhour = 0;
  if (rating >= 4.5) {
    bonusprice = totalprice * 0.05;
  }
  if (rating < 3) {
    bonusprice = 0;
  }
  if (ridedistance > 25) {
    extradistance = totalprice + 100;
  }
  if (ispeekhour) {
    peekhour = 50;
  }
  return bonusprice + extradistance + peekhour;
};
let drivbonus = driverbonus();
console.log("driver bonus price:" + drivbonus);

//WEEKLY RAID ANALYSIS
let totalweeklydis = 0;
let aboverides = 0;
let totalhigestdis = 0;
let average = 0;
let loyeltbonus = 0;
const weeklyRideanalysis = (weeklyRides) => {
  for (let i = 0; i < weeklyRides.length; i++) {
    totalweeklydis = totalweeklydis + weeklyRides[i];
    average = totalweeklydis / weeklyRides.length;
    if (weeklyRides[i] > 20) {
      aboverides = aboverides + 1;
    }
    if (totalhigestdis < weeklyRides[i]) {
      totalhigestdis = weeklyRides[i];
    }
    if (totalweeklydis > 100) {
      loyeltbonus = 200;
      console.log("loyelt bonus is:" + loyeltbonus);
    }
  }
  return {
    totalweeklydis,
    aboverides,
    totalhigestdis,
    average,
  };
};
weeklyRideanalysis(weeklyRides);
console.log(" total weekly distance:" + totalweeklydis + "km");
console.log(" the above rides:" + aboverides);
console.log(" higest ride is:" + totalhigestdis + "km");
console.log("average distance:" + average + "km");

// PAYMENT CHECK
const paymentcheck = () => {
  if (walletBalance > totalprice) {
    console.log("ride conformed");
  } else {
    console.log("ride not conformed");
  }
};
paymentcheck();
