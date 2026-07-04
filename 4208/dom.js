// document.getElementById("heading1").innerHTML="Dom is Awesome"
// let p=document.getElementById("para");
// p.innerHTML="Siddu"

function addrow(){
    let table=document.getElementById("t1")
    let newrow=table.insertRow()
    let cell1=newrow.insertCell(0);
    let cell2=newrow.insertCell(1);
    let cell3=newrow.insertCell(2);
    cell1.innerHTML="4";
    cell2.innerHTML="Prabhas";
    cell3.innerHTML="19";
}
addrow()
console.log(document)
