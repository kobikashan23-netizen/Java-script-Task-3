let hours = 5;
let ticketLost = false;
let parkingFull = false;
let fee = 0;

if (parkingFull) {
    console.log("Parking Area is Full");
}
else {
    if (ticketLost) {
        fee = 1000;
    }
    else if (hours <= 1) {
        fee = 100;
    }
    else if (hours <= 3) {
        fee = 100 + (hours - 1) * 50;
    }
    else {
        fee = 100 + (2 * 50) + (hours - 3) * 30;
    }
    console.log("Parking Fee: Rs." + fee);
}