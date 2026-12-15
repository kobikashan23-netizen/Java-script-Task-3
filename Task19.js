let materialType = "Cement";
let quantity = 100;

let stockAvailable = true;
let supplierVerified = true;
let qualityApproved = true;
let vehicleAvailable = true;
let urgentDelivery = true;
let managerApproved = true;

let pricePerUnit = 0;

if (materialType == "Cement") {
    pricePerUnit = 2500;
}
else if (materialType == "Steel") {
    pricePerUnit = 5000;
}
else if (materialType == "Sand") {
    pricePerUnit = 1500;
}
else if (materialType == "Bricks") {
    pricePerUnit = 50;
}
else {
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