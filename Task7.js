
let membership = "Premium";
let membershipActive = true;
let borrowedBooks = 3;
let overdueBooks = false;
let bookAvailable = true;

let maxBooks = 0;

switch (membership) {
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
    if (membershipActive) {
        if (borrowedBooks < maxBooks) {
            if (!overdueBooks) {
                if (bookAvailable) {
                    console.log("Book Issued Successfully");
                }
                else {
                    console.log("Book is not available");
                }
            }
            else {
                console.log("You have overdue books");
            }
        }
        else {
            console.log("Borrowing Limit Reached");
        }
    }
    else {
        console.log("Membership is not active");
    }
}
