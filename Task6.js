let vehicleType = "Car";
let engineProblem = true;
let spareParts = true;
let warrantyValid = false;

let cost = 0;

switch (vehicleType) {
    case "Car":
        cost = 5000;
        break;

    case "Bike":
        cost = 2000;
        break;

    case "Van":
        cost = 7000;
        break;

    default:
        console.log("Invalid Vehicle Type");
}

if (vehicleType == "Car" ||
    vehicleType == "Bike" ||
    vehicleType == "Van") {

    let repairCharge = 0;

    if (engineProblem) {
        repairCharge += 3000;
    }

    if (spareParts) {
        repairCharge += 2000;
    }

    if (warrantyValid) {
        repairCharge = 0;
    }

    cost = cost + repairCharge;

    console.log("Final Service Cost: Rs." + cost);
}