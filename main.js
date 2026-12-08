
let currentItem = "headphones";

let highestBid = 1000;
let highestBidder = "";
let auctionOpen = true;
let registeredName = "";

const items = {

    headphones: {
        name: "Wireless Headphones",
        startingBid: 1000,
        description: "Good quality headphones in excellent condition."
    },

    watch: {
        name: "Classic Wrist Watch",
        startingBid: 1500,
        description: "A stylish watch suitable for everyday use."
    },

    laptop: {
        name: "Student Laptop",
        startingBid: 8000,
        description: "A laptop listed for this week's student auction."
    }

};

let secondsLeft = 120;


// Select Auction Item
function selectItem(item) {

    currentItem = item;

    highestBid = items[item].startingBid;
    highestBidder = "";

    auctionOpen = true;
    secondsLeft = 120;

    document.getElementById("auction-name").textContent =
        items[item].name;

    document.getElementById("auction-description").textContent =
        items[item].description;

    document.getElementById("highest-bid").textContent =
        "₹" + highestBid.toLocaleString("en-IN");

    document.getElementById("highest-bidder").textContent =
        "No bids yet";

    document.getElementById("auction-status").textContent =
        "Auction is open";

    document.getElementById("winner").textContent = "";
    document.getElementById("message").textContent = "";

    document.getElementById("bid-button").disabled = false;

    document.getElementById("bid-button").style.opacity = "1";
}


// Bidder Registration
document.getElementById("register-form")
.addEventListener("submit", function(event) {

    event.preventDefault();

    registeredName =
        document.getElementById("reg-name").value.trim();

    document.getElementById("registration-message").textContent =
        "Registration successful! Welcome, " + registeredName;

    document.getElementById("bidder-name").value =
        registeredName;

});


// Place Bid
document.getElementById("bid-form")
.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!auctionOpen) {

        document.getElementById("message").textContent =
            "This auction has closed.";

        return;
    }

    const name =
        document.getElementById("bidder-name").value.trim();

    const amount =
        Number(document.getElementById("bid-amount").value);

    if (!name) {

        document.getElementById("message").textContent =
            "Please enter your name.";

    }

    else if (amount <= highestBid) {

        document.getElementById("message").textContent =
            "Your bid must be higher than ₹" + highestBid;

    }

    else {

        highestBid = amount;
        highestBidder = name;

        document.getElementById("highest-bid").textContent =
            "₹" + highestBid.toLocaleString("en-IN");

        document.getElementById("highest-bidder").textContent =
            "Highest bidder: " + highestBidder;

        document.getElementById("message").textContent =
            "Your bid has been placed successfully!";

        document.getElementById("bid-amount").value = "";

    }

});


// Close Auction
function closeAuction() {

    auctionOpen = false;

    document.getElementById("auction-status").textContent =
        "Auction Closed";

    document.getElementById("auction-status").style.color =
        "red";

    document.getElementById("bid-button").disabled = true;

    document.getElementById("bid-button").style.opacity = "0.5";

    if (highestBidder) {

        document.getElementById("winner").textContent =
            "Winner: " + highestBidder +
            " with a bid of ₹" +
            highestBid.toLocaleString("en-IN");

    }

    else {

        document.getElementById("winner").textContent =
            "No winner. No bids were placed.";

    }

}


// Auction Timer
function updateTimer() {

    if (!auctionOpen) {
        return;
    }

    const minutes = Math.floor(secondsLeft / 60);
    const seconds = secondsLeft % 60;

    document.getElementById("timer").textContent =
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0");

    if (secondsLeft <= 0) {

        closeAuction();

    }

    else {

        secondsLeft--;

    }

}

setInterval(updateTimer, 1000);
