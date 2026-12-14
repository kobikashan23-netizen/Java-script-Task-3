
let signal = "Green";
let emergencyVehicle = false;
let pedestrianCrossing = false;
let policeOverride = false;
let policeInstruction = "Stop";

if (policeOverride) {
    console.log("Follow Traffic Police Instruction: " + policeInstruction);
}
else if (emergencyVehicle) {
    console.log("Emergency Vehicle Priority");
    console.log("Give Way");
}
else if (pedestrianCrossing) {
    console.log("Stop - Pedestrian Crossing");
}
else {
    switch (signal) {
        case "Red":
            console.log("Stop");
            break;

        case "Yellow":
            console.log("Prepare to Stop");
            break;

        case "Green":
            console.log("Move");
            break;

        default:
            console.log("Invalid Traffic Signal");
    }
}
