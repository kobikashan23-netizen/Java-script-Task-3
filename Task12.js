
let ticketType = "Gold";
let ticketsAvailable = true;
let quantity = 3;
let age = 20;

let price = 0;

switch (ticketType) {
    case "Silver":
        price = 2000;
        break;

    case "Gold":
        price = 5000;
        break;

    case "Platinum":
        price = 10000;
        break;

    case "VIP":
        price = 15000;
        break;

    default:
        console.log("Invalid Ticket Category");
}

if (price > 0) {
    if (ticketsAvailable) {
        if (quantity > 0 && quantity <= 5) {
            if (ticketType == "VIP" && age < 18) {
                console.log("VIP Ticket Requires 18+ Age");
            }
            else {
                let total = price * quantity;

                if (quantity >= 3) {
                    total = total - (total * 5 / 100);
                }

                console.log("Ticket Booking Successful");
                console.log("Ticket Type: " + ticketType);
                console.log("Total Amount: Rs. " + total);
            }
        }
        else {
            console.log("Maximum 5 Tickets Allowed");
        }
    }
    else {
        console.log("Tickets Not Available");
    }
}
