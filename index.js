const BASE_URL = "http://localhost:1337";

const renderPage = async () => {
    let response = await axios.get(`${BASE_URL}/api/products?populate=*`);
    let products = response.data.data;

    products.forEach(product => {
        document.querySelector("#product-list").innerHTML += `
        <div class="product-container">
            <h2>${product.productName}</h2>
            <img src="${BASE_URL}${product.product_image?.url}" height="100"/>
            <p>${product.product_description}</p>
            <p><strong>Pris: ${product.price}kr</strong></p>
        </div>`
    })

}

const createProduct = async (e) => {
    e.preventDefault();

    //Ladda upp bild till Media Library
    const myImage = document.querySelector("#image").files;

    let imgData = new FormData();
    imgData.append("files", myImage[0])

    //POST till api/upload

    await axios.post(BASE_URL + "/api/upload", imgData).then(async (response) => {
        
        let newProduct = {
            productName: document.querySelector("#name").value,
            product_description: document.querySelector("#description").value,
            price: document.querySelector("#price").value,
            product_image: response.data[0].id
    }

    await axios.post(BASE_URL + "/api/products", {
        data: newProduct
    })

    })
}


document.querySelector("#createProduct").addEventListener("click", createProduct)

renderPage();