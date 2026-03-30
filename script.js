let service = [];
const servicebody = document.getElementById("servicebody")
const totalprices = document.getElementById("totalprices")

document.querySelectorAll(".addbtn").forEach((button, index)=>{
    button.addEventListener("click" , ()=>{
        const name = button.getAttribute("data-name")
        const price =parseInt(button.getAttribute("data-price"));

        service.push({name,price,id: Date.now()});
        update();
    })
})

function update(){
    servicebody.innerHTML=""
    let total = 0;

    service.forEach((item, index)=>{
        total+=item.price;
 
 let row = `

                <tr>
                    <th>${index +1}</th>
            <th>${item.name}</th>
            <th>${item.price}</th>
           <th><button id="remove" onclick ="removeItem(${index})" >Remove Item</button></th>
                </tr>`;

           

        servicebody.innerHTML += row;
    })
    totalprices.innerHTML = total;
}

window.removeItem = function(index) {
    service.splice(index, 1);
    update();
}


function booknow() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message");

    if (name !== "" && email !== "" && phone !== "") {
        document.getElementById("message").innerText = "Thank you For Booking the Service We will get back to you soon!"
    } else {
        document.getElementById("message").innerText = "Please fill all fields!"
    }
}


