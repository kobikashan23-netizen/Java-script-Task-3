
let accountVerified = true;
let skillsMatch = true;
let rating = 4.5;
let activeProjects = 2;
let projectBudget = 10000;
let minimumBudget = 8000;
let escrowDeposited = true;

if (accountVerified) {

    if (skillsMatch) {

        if (rating >= 4.0) {

            if (activeProjects < 3) {

                if (projectBudget >= minimumBudget) {

                    if (escrowDeposited) {

                        console.log("Project Assignment Approved");
                        console.log("Freelancer Rating: " + rating);
                        console.log("Project Budget: Rs. " + projectBudget);

                    }
                    else {
                        console.log("Rejected: Client payment not deposited into escrow");
                    }

                }
                else {
                    console.log("Rejected: Project budget is below minimum budget");
                }

            }
            else {
                console.log("Rejected: Freelancer has 3 or more active projects");
            }

        }
        else {
            console.log("Rejected: Freelancer rating must be at least 4.0");
        }

    }
    else {
        console.log("Rejected: Skills do not match project requirements");
    }

}
else {
    console.log("Rejected: Freelancer account is not verified");
}
