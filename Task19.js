
let materialType = "Cement";
let quantity = 100;

let stockAvailable = true;
let supplierVerified = true;
let qualityApproved = true;
let vehicleAvailable = true;
let urgentDelivery = true;
let managerApproved = true;

let pricePerUnit = 0;

switch (materialType) {
    case "Cement":
        pricePerUnit = 2500;
        break;

    case "Steel":
        pricePerUnit = 5000;
        break;

    case "Sand":
        pricePerUnit = 1500;
        break;

    case "Bricks":
        pricePerUnit = 50;
        break;

    default:
        console.log("Invalid Material Type");
}

if (pricePerUnit > 0) {
    if (stockAvailable) {
        if (supplierVerified) {
            if (qualityApproved) {
                if (vehicleAvailable) {
                    if (managerApproved) {

                        let total = pricePerUnit * quantity;

                        if (urgentDelivery) {
                            total += total * 15 / 100;
                        }

                        console.log("Order Approved");
                        console.log("Material: " + materialType);
                        console.log("Quantity: " + quantity);
                        console.log("Total Cost: Rs. " + total);

                    }
                    else {
                        console.log("Manager Approval Required");
                    }
                }
                else {
                    console.log("Delivery Vehicle Not Available");
                }
            }
            else {
                console.log("Quality Certificate Not Approved");
            }
        }
        else {
            console.log("Supplier Not Verified");
        }
    }
    else {
        console.log("Required Material Not Available");
    }
}
