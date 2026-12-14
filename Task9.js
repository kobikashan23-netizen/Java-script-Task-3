let plan = "Quarterly";
let trainer = true;
let locker = true;
let paymentSuccessful = true;
let activeMembership = true;

let amount = 0;

switch (plan) {
    case "Monthly":
        amount = 3000;
        break;

    case "Quarterly":
        amount = 8000;
        break;

    case "Annual":
        amount = 25000;
        break;

    default:
        console.log("Invalid Membership Plan");
}

if (amount > 0) {

    if (paymentSuccessful) {

        if (trainer) {
            amount += 5000;
        }

        if (locker) {
            amount += 1000;
        }

        if (activeMembership) {
            console.log("Membership Renewal");
        }
        else {
            console.log("New Membership");
        }

        console.log("Final Amount: Rs." + amount);
    }
    else {
        console.log("Payment Failed");
    }
}