
let faultType = "Transformer";
let affectedCustomers = 100;
let hospitalAffected = true;
let backupPower = true;
let technicianAvailable = true;

if (hospitalAffected) {
    console.log("Highest Priority Incident");
}
else if (affectedCustomers > 50) {
    console.log("High Priority Incident");
}
else {
    console.log("Normal Priority Incident");
}

if (backupPower) {
    console.log("Provide Temporary Power Supply");
}

if (technicianAvailable) {
    switch (faultType) {
        case "Transformer":
            console.log("Send Specialist Technician");
            break;

        case "Cable":
            console.log("Send Cable Repair Team");
            break;

        case "Meter":
            console.log("Send Meter Technician");
            break;

        default:
            console.log("Invalid Fault Type");
    }
}
else {
    console.log("Create Maintenance Request");
}
