/*
 * Part 0 - The Buggy JavaScript
function calculateOrderTotal(items, discount){
    let total = 0;
    for (let i = 0; i < items.length; i++) {
        total += items[i].price * items[i].quantity;
    }
    return total - discount;
}
let order = {
    customer: "Layla",
    items: [
        { price: "250 EGP", quantity: 2 },
        { price: 100, quantity: 1 }
    ]
}
console.log(calculateOrderTotal(order.items, "50"));
console.log(order.shippingAddress.city);
 */

// ============================================================
// Part 1 - Add Types
// ============================================================
/*function calculateOrderTotal(items: { price: number; quantity: number }[], discount: number): number {
    let total = 0;
    for (const item of items) {
        total += item.price * item.quantity;
    }
    return total - discount;
}
let order = {
    customer: "Layla",
    items: [
        { price: "250 EGP", quantity: 2 },
        { price: 100, quantity: 1 }
    ]
}
console.log(calculateOrderTotal(order.items, "50"));
console.log(order.shippingAddress.city);*/


// ============================================================
// Part 2 - Order Status
// ============================================================
type OrderStatus = "pending" | "shipped" | "delivered" | "cancelled";
function canCancelOrder(status: OrderStatus): boolean {
    return status === "pending" || status === "shipped";
}
console.log(canCancelOrder("pending"));
console.log(canCancelOrder("delivered")); 
//console.log(canCancelOrder("refunded")); 







// ============================================================
// Part 3 - Warehouse Bins
// ============================================================
type WarehouseBin = [number, number];
let bin1: WarehouseBin = [4, 12];
console.log(bin1);
//let bin2: WarehouseBin = [4, "A"];






// ============================================================
// Part 4 - Products and Orders
// ============================================================

// a) Interfaces //
interface Product {
    id: string;
    name: string;
    price: number;
    costPrice: number;
}

interface OrderItem {
    product: Product;
    quantity: number;
}

interface Order {
    id: string;
    customer: string;
    items: OrderItem[];
    status: OrderStatus;
    readonly createdAt: string;
    shippedAt?: string;
}

// b) Create some data //
const product1: Product = {
    id: "101",
    name: "Laptop",
    price: 12000,
    costPrice: 9000
};

const pendingOrder: Order = {
    id: "1",
    customer: "Layla",
    items: [
        {product: product1, quantity: 2}
    ],
    status: "pending",
    createdAt: new Date().toISOString()
};

// c) Ship it //
pendingOrder.status = "shipped";
pendingOrder.shippedAt = new Date().toISOString();
console.log(pendingOrder);
//pendingOrder.status = "refunded";

// d) Test `readonly` //
//pendingOrder.createdAt = "2020-01-01";

// e) Update the total function //
function calculateOrderTotal(items: OrderItem[], discount: number = 0): number {
    let total = 0;
    for (const item of items) {
        total += item.product.price * item.quantity;
    } return total - discount;
}
console.log(calculateOrderTotal(pendingOrder.items));


// ============================================================
// Part 5 - Type Narrowing
// ============================================================
const product2: Product = {
    id: "85",
    name: "PC",
    price: 8000,
    costPrice: 5000
};

const product3: Product = {
    id: "33",
    name: "Smartphone",
    price: 15000,
    costPrice: 11000
};

function findProductById(id: string | number, products: Product[]): Product | string {
    if (typeof id === "number") {
        id = id.toString();
    }
    const product = products.find(p => p.id === id);
    if (!product) {
        return `Product with ID ${id} not found`;
    }
    return product;
}
console.log(findProductById("101", [product1, product2, product3]));
console.log(findProductById(101, [product1, product2, product3]));
console.log(findProductById("999", [product1, product2, product3]));






// ============================================================
// Part 6 - Generics
// ============================================================
function getFirst<T>(arr: T[]): T | undefined {
    return arr[0];
}
console.log(getFirst(pendingOrder.items));
console.log(getFirst(["Pizza", "Burger", "Pasta"]));
console.log(getFirst([]));

interface ApiResponse<T> {
  data: T;
  message: string;
}
const orderResponse: ApiResponse<Order> = {
    data: pendingOrder,
    message: "Order retrieved successfully"
};
const productResponse: ApiResponse<Product> = {
    data: product1,
    message: "Product retrieved successfully"
};
//orderResponse.data = "Shipped order from customer Layla with ID 1";
console.log(orderResponse, productResponse);






// ============================================================
// Part 7 - Utility Types
// ============================================================
type newProduct = Omit<Product, "id">;
type PublicProduct = Omit<Product, "costPrice">;
type productUpdate = Partial<newProduct & Readonly<Pick<Product, "id">>>;
type ProductPreview = Pick<Product, "id" | "name">;

const NewProduct1: newProduct = {
    name: "Tablet",
    price: 7000,
    costPrice: 5000
};

const ProductPreview1: ProductPreview = {
    id: "102",
    name: "Headphones",
};

const productUpdate1: productUpdate = {
    price: 11000
};

const PublicProduct1: PublicProduct = {
    id: "103",
    name: "Tablet",
    price: 7000,
};
console.log(NewProduct1, ProductPreview1, productUpdate1, PublicProduct1);

let idCounter = 1;
function CreateProduct(input: newProduct): Product {
    return {
        id: `${idCounter++}`,
        ...input
    };
}

function UpdateProduct(product: Product, changes: productUpdate): Product {
    return {
        ...product,
        ...changes
    };
}
const originalProduct = CreateProduct(NewProduct1);
const updatedProduct = UpdateProduct(originalProduct, productUpdate1);
console.log(originalProduct, updatedProduct);

function toPublicProduct(product: Product): PublicProduct {
    const {costPrice, ...publicProduct} = product;
    return {
        ...publicProduct
    };
}
const publicProduct1 = toPublicProduct(originalProduct);
console.log(publicProduct1);
//console.log(publicProduct1.costPrice); 
