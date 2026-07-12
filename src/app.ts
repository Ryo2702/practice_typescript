//enum
// enum Direction {
//     UP,
//     DOWN,
//     LEFT,
//     RIGHT
// }

// let move: Direction = Direction.DOWN;//default 1
// let move2: Direction = Direction.RIGHT;//default 3
// let move3: Direction = Direction.LEFT;//default 2
// let move4: Direction = Direction.UP;//default 0


// console.log(move);
// console.log(move2);
// console.log(move3);
// console.log(move4);

// * Create a string enum OrderStatus with values Pending, Shipped, Delivered, Cancelled. Write a function getStatusMessage(status: OrderStatus): string that returns a message per status using a switch statement.

enum OrderStatus {
    Pending = "PENDING",
    Shipped = "SHIPPED",
    Delivered = "DELIVERED",
    Cancelled = "CANCELLED"
}

function getStatusMessage(status: OrderStatus) {
    switch (status) {
        case OrderStatus.Pending:
            console.log("is on the process.");
            break;
        case OrderStatus.Shipped:
            console.log("its on the way");
            break;
        case OrderStatus.Delivered:
            console.log("item has been delivered.");
            break;
        case OrderStatus.Cancelled:
            console.log("order has been cancelled.");
            break;
        default:
            const __exhaustedCheck: never = status;

            return __exhaustedCheck;
    }
}


getStatusMessage(OrderStatus.Delivered)
