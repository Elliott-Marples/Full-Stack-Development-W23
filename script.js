// Main
useAsyncWithReject();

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
function useCallbackExample() {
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

// ── Task 5 - Refactoring callback into promise ──
function usePromiseExample() {
    function getUser(userId) {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log("Fetched user");
                resolve({ id: userId, name: "El"});
            }, 1000);
        })
    }

    function getOrders(user) {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log("Fetched orders for " + user.name);
                resolve(["Order1", "Order2"]);
            }, 1000);
        })
    }

    function getOrderDetails(order) {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log("Details for " + order);
                resolve({ item: "Laptop", price: 999 });
            }, 1000);
        })
    }

    // Clean promise chain - no nesting
    getUser(1)
        .then(user => getOrders(user))
        .then(orders => getOrderDetails(orders[0]))
        .then(details => console.log("Final result:", details))
        .catch(error => console.log("Error:", error))
}

// ── Task 6 - Async/Await ──
function useAsyncExample() {
    function getUser(userId) {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log("Fetched user");
                resolve({ id: userId, name: "El"});
            }, 1000);
        })
    }

    function getOrders(user) {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log("Fetched orders for " + user.name);
                resolve(["Order1", "Order2"]);
            }, 1000);
        })
    }

    function getOrderDetails(order) {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log("Details for " + order);
                resolve({ item: "Laptop", price: 999 });
            }, 1000);
        })
    }

    // Uses async/await instead of promise chain
    async function processOrder() {
        try {
            const user = await getUser(1);
            const orders = await getOrders(user);
            const details = await getOrderDetails(orders[0]);
            console.log("Final result:", details);
        } catch (error) {
            console.log("Error:", error);
        }
    }

    processOrder();
}

// ── Task 7 - Error Handling with Async/Await ──
function useAsyncWithReject() {
    function riskyOperation() {
        return new Promise((resolve, reject) => {
            const random = Math.random();
            setTimeout(() => {
                if (random > 0.5) {
                    resolve("Success! Value: " + random.toFixed(2));
                } else {
                    reject("Failed! Value: " + random.toFixed(2));
                }
            }, 1000);
        });
    }

    async function runOperation() {
        try {
            const result = await riskyOperation();
            console.log(result);
        } catch (error) {
            console.error("Caught an error:", error);
        } finally {
            console.log("Operation attempt complete.");
        }
    }
    
    runOperation();
}