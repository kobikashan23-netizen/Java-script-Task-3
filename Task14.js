let cropType = "Rice";
let quantity = 100;
let grade = "A";

let unitPrice = 100;
let moistureDeductionPercent = 5;
let lowDemand = true;

let total = 0;

switch (cropType) {
    case "Rice":
        unitPrice = 100;
        break;

    case "Corn":
        unitPrice = 80;
        break;

    case "Vegetables":
        unitPrice = 60;
        break;

    default:
        console.log("Invalid Crop Type");
}

if (cropType == "Rice" ||
    cropType == "Corn" ||
    cropType == "Vegetables") {
    total = quantity * unitPrice;

    if (grade == "A") {
        total = total + (total * 20 / 100);
    }
    else if (grade == "B") {
        total = total;
    }
    else if (grade == "C") {
        total = total - (total * 20 / 100);
    }
    else {
        console.log("Invalid Grade");
    }

    total = total - (total * moistureDeductionPercent / 100);

    if (lowDemand) {
        total = total - (total * 10 / 100);
    }
    console.log("Final Amount: Rs." + total);
}