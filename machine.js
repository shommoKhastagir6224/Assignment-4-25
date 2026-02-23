// Function to handle toggle logic between INTEREST and REJECTED
function toggleDecision(i, newDecision) {
    const disition = document.getElementById(`disition-${i}`);
    const interviewCount = document.getElementById("interview-count");
    const rejectedCount = document.getElementById("rejected-count");
    const card = document.getElementById(`job-card-${i}`); // card reference

    // Get the previous decision (INTEREST or REJECTED)
    const prevDecision = disition ? disition.innerText : null;

    // Decrease count based on previous decision
    if (prevDecision === "INTEREST" && interviewCount) {
        interviewCount.innerText = Number(interviewCount.innerText) - 1;
    }
    if (prevDecision === "REJECTED" && rejectedCount) {
        rejectedCount.innerText = Number(rejectedCount.innerText) - 1;
    }

    // Set the new decision text
    if (disition) disition.innerText = newDecision;

    // Increase count based on new decision
    if (newDecision === "INTEREST" && interviewCount) {
        interviewCount.innerText = Number(interviewCount.innerText) + 1;

        // Change background color to green
        if (disition) {
            disition.style.backgroundColor = "green";
            disition.style.border = "none"
        }
    }
    if (newDecision === "REJECTED" && rejectedCount) {
        rejectedCount.innerText = Number(rejectedCount.innerText) + 1;

        // Change background color to red
        if (disition) {
            disition.style.backgroundColor = "red"; 
            disition.style.border = "none"

        }
    }
}

// Loop through all job cards (1 to 8)
for (let i = 1; i <= 8; i++) {
    const interestBtn = document.getElementById(`interview_btn-${i}`);
    const rejectBtn = document.getElementById(`rejected_btn-${i}`);

    // INTEREST button click event
    if (interestBtn) {
        interestBtn.addEventListener("click", function () {
            const card = document.getElementById(`job-card-${i}`);
            const target = document.getElementById("add-card");

            // Move card to target container
            if (card && target) target.appendChild(card);

            // Apply toggle logic with INTEREST
            toggleDecision(i, "INTEREST");
        });
    }

    // REJECT button click event
    if (rejectBtn) {
        rejectBtn.addEventListener("click", function () {
            const card = document.getElementById(`job-card-${i}`);
            const target = document.getElementById("add-card");

            // Move card to target container
            if (card && target) target.appendChild(card);

            // Apply toggle logic with REJECTED
            toggleDecision(i, "REJECTED");
        });
    }
}

// Remove button logic
for (let i = 1; i <= 8; i++) {
    const removeButton = document.getElementById(`remove-card-${i}`);
    const totalCount1 = document.getElementById("total-count-1");
    const totalCount2 = document.getElementById("total-count-2");

    if (removeButton) {
        removeButton.addEventListener("click", function () {
            const card = document.getElementById(`job-card-${i}`);
            if (card) {
                card.remove();

                // Decrease total count when a card is removed
                if (totalCount1 && totalCount2) {
                    totalCount1.innerText = Math.max(0, Number(totalCount1.innerText) - 1);
                    totalCount2.innerText = Math.max(0, Number(totalCount2.innerText) - 1);
                }
            }
        });
    }
}