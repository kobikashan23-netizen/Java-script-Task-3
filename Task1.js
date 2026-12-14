let age = 10;
let ticketPrice = 1000;
let availableSeats = 5;
let travelDateValid = true;

let finalPrice = 0;

if (travelDateValid) {
    if (availableSeats > 0) {
        if (age < 5) {
            finalPrice = 0;
        }
        else if (age <= 12) {
            finalPrice = ticketPrice / 2;
        }
        else {
            finalPrice = ticketPrice;
        }
        console.log("Booking Successful");
        console.log("Ticket Price: Rs." + finalPrice);
    }
    else {
        console.log("No Seats Available");
    }
}
else {
    console.log("Invalid Travel Date");
}