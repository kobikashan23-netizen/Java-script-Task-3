let admissionActive = true;
let locationValid = true;
let routeAvailable = true;
let seatAvailable = true;
let feePaid = true;
let pickupAssigned = true;

if (admissionActive) {

    if (locationValid) {

        if (routeAvailable) {

            if (seatAvailable) {

                if (feePaid) {

                    if (pickupAssigned) {
                        console.log("Transport Registration Confirmed");
                    }
                    else {
                        console.log("Pickup Point Not Assigned");
                    }
                }
                else {
                    console.log("Transport Fee Not Paid");
                }
            }
            else {
                console.log("No Bus Seat Available");
            }
        }
        else {
            console.log("Selected Route Not Available");
        }
    }
    else {
        console.log("Location Outside Service Area");
    }
}
else {
    console.log("School Admission Not Active");
}