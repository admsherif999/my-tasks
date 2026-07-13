var products = [
    { proName: "JBL Headphone", proDesc: "Bluetooth Headphone, Tune 720BT (Black)", proStatus: true },
    { proName: "rolex", proDesc: "smart watch", proStatus: false },
    { proName: "PlayStation", proDesc: "PlayStation 5 Console Slim", proStatus: true }
]

var tableBody = document.querySelector("tbody");

var displayProducts = () => {

    tableBody.innerHTML = "";

    products.forEach((el, index) => {
        tableBody.innerHTML += `
                <tr>
                    <th scope="col">${index + 1}</th>
                    <th scope="col">${el.proName}</th>
                    <th scope="col">${el.proDesc}</th>
                    <th scope="col" class=" text-${el.proStatus === true ? 'success' : 'danger'}">${el.proStatus === true ? "Completed" : "Waiting"}</th>
                    <td class="d-flex gap-2">
                        <button class="btn btn-danger" type="submit" title="delete task" onclick = "deleteProduct(${index})">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                                <path fill="currentColor"
                                    d="M16 9v10H8V9zm-1.5-6h-5l-1 1H5v2h14V4h-3.5zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2z" />
                            </svg>
                        </button>
                        <button class="btn btn-warning" type="submit" title="Edit task" onclick = "updateProduct(${index})">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                                <path fill="currentColor"
                                    d="M18.925 3.137a3.027 3.027 0 0 0-4.283.001l-9.507 9.52a3.03 3.03 0 0 0-.885 2.139V18c0 .414.336.75.75.75h3.223c.803 0 1.573-.32 2.14-.887l9.5-9.506a3.03 3.03 0 0 0 0-4.28zM4 20.25a.75.75 0 0 0 0 1.5h16a.75.75 0 0 0 0-1.5z" />
                            </svg>
                        </button>
                    </td>
                </tr>
        `;
    });
}

displayProducts();

var addTaskBtn = document.querySelector("#addTask");
var taskNameInput = document.querySelector("#taskName");
var taskDescInput = document.querySelector("#taskDescription");

var addTask = () => {
    if (taskNameInput.value.trim() !== "" && taskDescInput.value.trim() !== "") {
        var newProduct = {
            proName: taskNameInput.value,
            proDesc: taskDescInput.value,
            proStatus: false
        }
        products.push(newProduct);
        displayProducts();
    } else {
        alert("Please fill the inputs..!");
    }
}

addTaskBtn.addEventListener("click", () => {
    addTask();
})


var deleteProduct = (index) => {
    products.splice(index, 1);
    displayProducts();
}


var updateProduct = (index) => {

    var updateBoth = confirm(
        "Do you want to update both name and description?"
    );

    if (updateBoth) {

        var newProduct = {

            proName: prompt("Enter the new product name:"),

            proDesc: prompt("Enter the new product description:"),

            proStatus: products[index].proStatus
        };

        if (
            newProduct.proName === null ||
            newProduct.proName.trim() === "" ||
            newProduct.proDesc === null ||
            newProduct.proDesc.trim() === ""
        ) {

            alert("Invalid product!");
            return;
        }

        products[index] = newProduct;

    } else {

        var updateProName = confirm(
            "Do you want to update the product name?"
        );

        if (updateProName) {

            var proName = prompt(
                "Enter the new product name:"
            );

            if (
                proName === null ||
                proName.trim() === ""
            ) {

                alert("Invalid product!");
                return;
            }

            products[index].proName = proName;

        } else {

            var proDesc = prompt(
                "Enter the new product description:"
            );

            if (
                proDesc === null ||
                proDesc.trim() === ""
            ) {

                alert("Invalid product!");
                return;
            }

            products[index].proDesc = proDesc;
        }
    }

    displayProducts();
};

var displayProducts = (status = "all") => {

    tableBody.innerHTML = "";

    products.forEach((el, index) => {

        if (
            status === "all" ||
            (status === "completed" && el.proStatus) ||
            (status === "waiting" && !el.proStatus)
        ) {

            tableBody.innerHTML += `
                <tr>
                    <th scope="col">${index + 1}</th>
                    <th scope="col">${el.proName}</th>
                    <th scope="col">${el.proDesc}</th>
                    <th scope="col" class=" text-${el.proStatus === true ? 'success' : 'danger'}">${el.proStatus === true ? "Completed" : "Waiting"}</th>
                    <td class="d-flex gap-2">
                        <button class="btn btn-danger" type="submit" title="delete task" onclick = "deleteProduct(${index})">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                                <path fill="currentColor"
                                    d="M16 9v10H8V9zm-1.5-6h-5l-1 1H5v2h14V4h-3.5zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2z" />
                            </svg>
                        </button>
                        <button class="btn btn-warning" type="submit" title="Edit task" onclick = "updateProduct(${index})">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                                <path fill="currentColor"
                                    d="M18.925 3.137a3.027 3.027 0 0 0-4.283.001l-9.507 9.52a3.03 3.03 0 0 0-.885 2.139V18c0 .414.336.75.75.75h3.223c.803 0 1.573-.32 2.14-.887l9.5-9.506a3.03 3.03 0 0 0 0-4.28zM4 20.25a.75.75 0 0 0 0 1.5h16a.75.75 0 0 0 0-1.5z" />
                            </svg>
                        </button>
                    </td>
                </tr>
        `;
        }
    });
};

allBtn = document.querySelector("#All");
completedBtn = document.querySelector("#Completed");
waitingBtn = document.querySelector("#Waiting");

allBtn.addEventListener("click", () => {
    displayProducts("all");
});

completedBtn.addEventListener("click", () => {
    displayProducts("completed");
});

waitingBtn.addEventListener("click", () => {
    displayProducts("waiting");
});


