let people = 4;
let tableAvailable = true;
let reservationTimeValid = true;
let tableType = "";

if (people <= 0) {
    console.log("Invalid Number of People");
}
else if (people > 10) {
    tableType = "Group Reservation";
}
else if (people >= 6) {
    tableType = "Large Table";
}
else if (people >= 3) {
    tableType = "Medium Table";
}
else {
    tableType = "Small Table";
}
if (people > 0) {
    if (tableAvailable) {
        if (reservationTimeValid) {
            console.log("Reservation Successful");
            console.log("Table Type: " + tableType);
        }
        else {
            console.log("Outside Working Hours");
        }
    }
    else {
        console.log("Selected Table Not Available");
    }
}