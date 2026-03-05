// Main
usePromise();

// ── Task 1 - Callbacks recap ──
function useCallback() {
    function greetUser(name, callback) {
        console.log("Hello, " + name + "!");
        callback();
    }

    function afterGreeting() {
        console.log("The greeting is complete.");
    }

    greetUser("Alice", afterGreeting);
}

// ── Task 2 - Sync v Async recap ──
function useTimeout() {
    console.log("Step 1: Start");

    setTimeout(function() {
        console.log("Step 2: This runs after 2 seconds");
    }, 2000);

    console.log("Step 3: End");
}

// ── Task 3 - Callback hell ──
function useMultipleCallbacks() {
    function getUser(userId, callback) {
        setTimeout(() => {
            console.log("Fetched user");
            callback({ id: userId, name: "El"});
        }, 1000);
    }

    function getOrders(user, callback) {
        setTimeout(() => {
        console.log("Fetched orders for " + user.name);
            callback(["Order1", "Order2"]);
        }, 1000);
    }

    function getOrderDetails(order, callback) {
        setTimeout(() => {
            console.log("Details for " + order);
            callback({ item: "Laptop", price: 999 });
        }, 1000);
    }

    // Nested callbacks - hard to read and maintain
    getUser(1, function(user) {
        getOrders(user, function(orders) {
            getOrderDetails(orders[0], function(details) {
                console.log("Final result:", details);
            });
        });
    });
}

// ── Task 4 - Creating and using a Promise ──
function usePromise() {
    const myPromise = new Promise((resolve, reject) => {
        const success = true;
        setTimeout(() => {
            if (success) {
                resolve("Operation completed successfully!");
            } else {
                reject("Something went wrong.");
            }
        }, 1500);
    });

    myPromise
        .then(result => console.log("Success:", result))
        .catch(error => console.log("Error:", error));

    console.log("Promise created - waiting for result...");
}