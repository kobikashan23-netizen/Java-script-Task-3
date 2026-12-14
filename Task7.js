let membershipActive = true;
let membershipType = "Premium";
let borrowedBooks = 3;
let overdueBooks = false;
let bookAvailable = true;

let maxBooks = 0;

if (membershipActive) {

    switch (membershipType) {
        case "Basic":
            maxBooks = 2;
            break;

        case "Premium":
            maxBooks = 5;
            break;

        case "Gold":
            maxBooks = 10;
            break;

        default:
            console.log("Invalid Membership Type");
    }

    if (maxBooks > 0) {
        if (borrowedBooks < maxBooks) {
            if (!overdueBooks) {
                if (bookAvailable) {
                    console.log("Book Issued Successfully");
                }
                else {
                    console.log("Book Not Available");
                }
            }
            else {
                console.log("Please Return Overdue Books");
            }
        }
        else {
            console.log("Borrowing Limit Reached");
        }
    }
}
else {
    console.log("Membership is Not Active");
}