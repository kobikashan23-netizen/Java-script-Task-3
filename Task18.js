
let walletActive = true;

let correctPIN = "1234";
let enteredPIN = "1234";

let wrongAttempts = 0;

let amount = 60000;
let balance = 100000;
let dailyLimit = 80000;

let correctOTP = "5678";
let enteredOTP = "5678";

if (walletActive) {

    if (wrongAttempts >= 3) {
        console.log("Wallet Temporarily Blocked");
    }

    else {

        if (enteredPIN == correctPIN) {

            if (amount > 50000) {

                if (enteredOTP == correctOTP) {

                    if (balance >= amount) {

                        if (amount <= dailyLimit) {

                            console.log("Transaction Successful");
                            console.log("Transaction Amount: Rs. " + amount);
                            console.log("Remaining Balance: Rs. " + (balance - amount));

                        }

                        else {
                            console.log("Daily Transaction Limit Exceeded");
                        }

                    }

                    else {
                        console.log("Insufficient Wallet Balance");
                    }

                }

                else {
                    console.log("Incorrect OTP");
                }

            }

            else {

                if (balance >= amount) {

                    if (amount <= dailyLimit) {

                        console.log("Transaction Successful");
                        console.log("Transaction Amount: Rs. " + amount);
                        console.log("Remaining Balance: Rs. " + (balance - amount));

                    }

                    else {
                        console.log("Daily Transaction Limit Exceeded");
                    }

                }

                else {
                    console.log("Insufficient Wallet Balance");
                }

            }

        }

        else {

            wrongAttempts++;

            if (wrongAttempts >= 3) {
                console.log("Wallet Temporarily Blocked");
            }

            else {
                console.log("Incorrect PIN");
                console.log("Remaining Attempts: " + (3 - wrongAttempts));
            }

        }

    }

}

else {
    console.log("Wallet is Not Active");
}
