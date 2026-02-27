function giveDiscount (){
   let origBudget = document.getElementById("budget").value;
// 20% discount 
let disvalue =Number(.2*origBudget)
// display the output 
document.getElementById("discountOutput").innerHTML =`
        <div class="container bg-secondary">
            <h2 class="text-white">Recommended Brands:</h2>
            <button class="btn btn-success"> Acer </button>
            <button class="btn btn-success"> Lenovo </button>
            <button class="btn btn-success"> Apple </button>
       
         <p>Eligible Discount:<span class="bg-danger">${disvalue}</span></p>
        </div>`;
}
function storeLocal() {

    document.getElementById("storestation").innerHTML = `
        <div class="container bg-secondary rounded mt-5 p-4">
            <h4 class="text-white">Branches</h4>

            <h5 class="text-white mt-3">Acer</h5>
            <p class="text-white">Acer Concept Store - SM Megamall</p>
            <p class="text-white">Acer Store - SM Mall of Asia</p>

            <h5 class="text-white mt-3">Lenovo</h5>
            <p class="text-white">Lenovo Exclusive Store - SM North EDSA</p>
            <p class="text-white">Lenovo Store - Greenhills Shopping Center</p>

            <h5 class="text-white mt-3">Apple</h5>
            <p class="text-white">Power Mac Center - SM Mall of Asia</p>
            <p class="text-white">Power Mac Center - Greenbelt 3, Makati</p>

        </div>`;
}
