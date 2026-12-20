let products = [
    {id: 1, name: "Burger", price: 5, quantity: 10},
    {id: 2, name: "Pizza", price: 8, quantity: 15},
    {id: 3, name: "Coffee", price: 3, quantity: 20}
];

let editIndex = -1;

function displayProducts() {

    let table = document.getElementById("productTable");

    table.innerHTML = "";

    products.forEach((product, index) => {

        table.innerHTML += `
            <tr>
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>${product.price}</td>
                <td>${product.quantity}</td>

                <td>
                    <button class="edit"
                    onclick="editProduct(${index})">
                    Edit</button>

                    <button class="delete"
                    onclick="deleteProduct(${index})">
                    Delete</button>
                </td>
            </tr>
        `;
    });
}

function addProduct() {

    let name = document.getElementById("name").value;
    let price = document.getElementById("price").value;
    let quantity = document.getElementById("quantity").value;

    if (name === "" || price === "" || quantity === "") {
        alert("Please fill all fields!");
        return;
    }

    let newProduct = {
        id: products.length > 0
            ? Math.max(...products.map(p => p.id)) + 1
            : 1,
        name: name,
        price: Number(price),
        quantity: Number(quantity)
    };

    products.push(newProduct);

    displayProducts();
    clearForm();
}


function editProduct(index) {

    editIndex = index;

    document.getElementById("name").value = products[index].name;
    document.getElementById("price").value = products[index].price;
    document.getElementById("quantity").value = products[index].quantity;
}



function updateProduct() {

    if (editIndex === -1) {
        alert("Please select a product!");
        return;
    }

    let name = document.getElementById("name").value;
    let price = document.getElementById("price").value;
    let quantity = document.getElementById("quantity").value;

    if (name === "" || price === "" || quantity === "") {
        alert("Please fill all fields!");
        return;
    }

    products[editIndex].name = name;
    products[editIndex].price = Number(price);
    products[editIndex].quantity = Number(quantity);

    displayProducts();
    clearForm();

    editIndex = -1;

    alert("Updated successfully!");
}


function deleteProduct(index) {

    if (confirm("Are you sure you want to delete?")) {

        products.splice(index, 1);

        displayProducts();
        clearForm();

        editIndex = -1;
    }
}


function clearForm() {

    document.getElementById("name").value = "";
    document.getElementById("price").value = "";
    document.getElementById("quantity").value = "";
}
displayProducts();