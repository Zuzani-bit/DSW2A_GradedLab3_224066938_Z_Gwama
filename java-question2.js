//Qiestion 2

// adding functionality to thr Add botton

document.getElementById("add").onclick = function(){
    let input = document.getElementById("item").value.trim();
    if(input === ""){
        return;
    }
    else{
        let list = document.getElementById("list");
        let li = document.createElement("li");
        li.textContent = input;
        list.appendChild(li);

    }
    document.getElementById("item").value = "";
}

//Adding funvtionality to the remove Button
let removedCount = 0;
let removeBtn = document.getElementById("remove");
let list = document.getElementById("list");

removeBtn.onclick = function () {

    let input = document.getElementById("item").value.trim().toLowerCase();
    let items = list.getElementsByTagName("li");

    //A loop to look for an item a user want to remove

    for (let i = 0; i < items.length; i++) {

        if (items[i].textContent.toLowerCase() === input) {

            let removedText = items[i].textContent;
            list.removeChild(items[i]);

            // Display removed item
            let removedDisplay = document.createElement("p");
            removedDisplay.textContent = removedText;
            removedDisplay.style.color = "red";
            removedDisplay.style.fontWeight = "bold";

            removeBtn.after(removedDisplay);

            // showing the number of removed items
            removedCount++;

            let counterDisplay = document.createElement("p");
            counterDisplay.textContent = "Items removed: " + removedCount;
            counterDisplay.style.color = "green";
            removeBtn.after(counterDisplay);

            break;
        }
    }
    document.getElementById("item").value = "";
};

