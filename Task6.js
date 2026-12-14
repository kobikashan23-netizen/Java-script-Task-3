
let vehicleType = "Car";
let engineProblem = true;
let spareParts = true;
let warranty = false;

let amount = 0;

switch (vehicleType) {
    case "Car":
        amount = 5000;
        break;

    case "Bike":
        amount = 2000;
        break;

    case "Van":
        amount = 7000;
        break;

    default:
        console.log("Invalid Vehicle Type");
}

if (amount > 0) {
    let repairCharge = 0;

    if (engineProblem) {
        repairCharge += 3000;
    }

    if (spareParts) {
        repairCharge += 2000;
    }

    if (warranty) {
        repairCharge = 0;
    }

    amount += repairCharge;

    console.log("Vehicle Type: " + vehicleType);
    console.log("Final Service Cost: Rs. " + amount);
}
