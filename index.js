// JavaScript Electricity Bill.

function calculateBill(){

    let units = Number(document.getElementById("units").value);
    let bill = 0;

    if(units === 0 || units < 0) {
        document.getElementById("result").innerHTML =
    "Please Enter Valid Units.";

    return;
}

if(units <=100){
    bill = units*15;
}

else if(units <= 200){
    bill = (100*15)+((units-100)*20);
}

else{
    bill =(100*15) + (100*20) + ((units - 200)*30);
}
document.getElementById("result").innerHTML = 
"Units:" + units + "<br>" +
"Total Bill:Rs." +bill;

}