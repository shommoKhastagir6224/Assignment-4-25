// Function to handle toggle logic between INTEREST and REJECTED
function toggleDecision(i, newDecision) {
    const disition = document.getElementById(`disition-${i}`);
    const interviewCount = document.getElementById("interview-count");
    const rejectedCount = document.getElementById("rejected-count");

    const prevDecision = disition ? disition.innerText : null;

    if (prevDecision === "INTEREST" && interviewCount) {
        interviewCount.innerText = Number(interviewCount.innerText) - 1;
    }
    if (prevDecision === "REJECTED" && rejectedCount) {
        rejectedCount.innerText = Number(rejectedCount.innerText) - 1;
    }

    if (disition) disition.innerText = newDecision;

    if (newDecision === "INTEREST" && interviewCount) {
        interviewCount.innerText = Number(interviewCount.innerText) + 1;
        if (disition) {
            disition.style.backgroundColor = "green";
            disition.style.border = "none";
        }
    }
    if (newDecision === "REJECTED" && rejectedCount) {
        rejectedCount.innerText = Number(rejectedCount.innerText) + 1;
        if (disition) {
            disition.style.backgroundColor = "red";
            disition.style.border = "none";
        }
    }
}

document.querySelectorAll(".card").forEach(card => {
    card.classList.add("gap-5"); // সঠিকভাবে pb-5 যোগ করা হলো
    document.getElementById("cardItem").appendChild(card);
});



// Loop through all job cards (1 to 8)
for (let i = 1; i <= 8; i++) {
    const interestBtn = document.getElementById(`interview_btn-${i}`);
    const rejectBtn = document.getElementById(`rejected_btn-${i}`);

    if (interestBtn) {
        interestBtn.addEventListener("click", function () {
            const card = document.getElementById(`job-card-${i}`);
            const target = document.getElementById("add-card-1");

            if (card && target) {
                card.classList.add("my-5"); // Interview section এও pb-5
                target.appendChild(card);
            }

            toggleDecision(i, "INTEREST");
        });
    }

    if (rejectBtn) {
        rejectBtn.addEventListener("click", function () {
            const card = document.getElementById(`job-card-${i}`);
            const target = document.getElementById("add-card-2");

            if (card && target) {
                card.classList.add("my-5"); // Rejected section এও pb-5
                target.appendChild(card);
            }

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
                if (totalCount1 && totalCount2) {
                    totalCount1.innerText = Math.max(0, Number(totalCount1.innerText) - 1);
                    totalCount2.innerText = Math.max(0, Number(totalCount2.innerText) - 1);
                }
            }
        });
    }
}

// Default: Show All section
document.getElementById("cardItem").style.display = "block";
document.getElementById("add-card-1").style.display = "none";
document.getElementById("add-card-2").style.display = "none";

// Tab switching
document.getElementById("interview").addEventListener("click", function () {
    document.getElementById("cardItem").style.display = "none";
    document.getElementById("add-card-2").style.display = "none";
    document.getElementById("add-card-1").style.display = "block";
});

document.getElementById("all").addEventListener("click", function () {
    document.getElementById("cardItem").style.display = "block";
    document.getElementById("add-card-1").style.display = "none";
    document.getElementById("add-card-2").style.display = "none";
});

document.getElementById("Rejected").addEventListener("click", function () {
    document.getElementById("cardItem").style.display = "none";
    document.getElementById("add-card-1").style.display = "none";
    document.getElementById("add-card-2").style.display = "block";
});