let inStock = true;
let qualityPassed = true;
let packagingCompleted = true;
let addressVerified = true;
let fragile = true;
let specialPackaging = true;

if (inStock) {
    if (qualityPassed) {
        if (packagingCompleted) {

            if (addressVerified) {

                if (fragile) {

                    if (specialPackaging) {
                        console.log("Dispatch Confirmed");
                    }
                    else {
                        console.log("Special Packaging Required");
                    }
                }
                else {
                    console.log("Dispatch Confirmed");
                }
            }
            else {
                console.log("Address Not Verified");
            }
        }
        else {
            console.log("Packaging Not Completed");
        }
    }
    else {
        console.log("Quality Inspection Failed");
    }
}
else {
    console.log("Product Out of Stock");
}