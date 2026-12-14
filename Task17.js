
let ticketValid = true;
let passportVerified = true;
let flightType = "International";
let baggageWeight = 35;
let prohibitedItems = false;
let beforeDeadline = true;

let baggageLimit = 0;
let extraCharge = 0;

if (ticketValid) {
    if (passportVerified) {
        if (!prohibitedItems) {
            if (beforeDeadline) {

                switch (flightType) {
                    case "Domestic":
                        baggageLimit = 20;
                        break;

                    case "International":
                        baggageLimit = 30;
                        break;

                    default:
                        console.log("Invalid Flight Type");
                }

                if (baggageLimit > 0) {
                    if (baggageWeight > baggageLimit) {
                        extraCharge = (baggageWeight - baggageLimit) * 1000;
                    }

                    console.log("Check-in Successful");
                    console.log("Baggage Weight: " + baggageWeight + " kg");
                    console.log("Extra Charge: Rs. " + extraCharge);
                }
            }
            else {
                console.log("Check-in Deadline Passed");
            }
        }
        else {
            console.log("Prohibited Items Found");
        }
    }
    else {
        console.log("Passport Verification Failed");
    }
}
else {
    console.log("Invalid Ticket");
}
