// let a = Number(prompt("Enter side a"));
// let b = Number(prompt("Enter side b"));
// let c = Math.sqrt (a**2 + b**2);
// console.log("Hypotenuse is",c);
// let a = 2;
// let b = 4;
// let c = 6;
// a = a+b
// a = a/c
// c = c%b
// console .log("The Value of a is", + a +  " The Value of b is", +b+  "The value of C is" +c)
// let a = Number(prompt("Enter distance in kilometer"))
// let b = a*1.60934;
// console.log(`The distance of`   + a +   `kilometer is`    + b  + "meter")
// let arry=["Milk", "Bread", "Apples"]
// console.log("Shoping List ", arry);
// arry.splice=(, 1, "Banana", "Eggs")
// console.log("updated List" , arry);
// let studentName = ["Naila", "Hifza","Mahnoor","Rukshar","Nayab Khan","Samreen","Ayesha","Hifza","Shawaiz","Ayan"]
// let findValue = studentName.find(function(e){return e === "Nayab Khan";}
// );
// console.log(findValue)
// let shoppingList =["Milk", "Bread", "Apples"]
// console.log("Shopping List" , shoppingList);
// shoppingList.splice(1, 1, "Bananas", "Eggs");
// console.log("Updated List", shoppingList);
// shoppingList.pop()
// console.log("List after deleting last element" ,shoppingList);
// shoppingList.sort()
// console.log("Sorted List" , shoppingList);
// let indexValue = shoppingList.indexOf("Milk");
// console.log("Index Value of Milk is ", indexValue);
// shoppingList.push("Carrot", "Lettuce");
// console.log("After Update" , shoppingList);
// let drinkList = ["Juice", "pop"];

// let age= 82
// if (age >= 80) {
//     console.log("Yes, you are an adult")
// }
// else if(age>= 18){
//     console.log("Yes, you can vote")
// }
// else {
//     console.log("No, You can't vote")
// }

// let theList = ["Laurence", "Svekis", true, 35, null, undefined,
//     {test: "one", score: 55},
//     ["one", "two"]
// ]
// console.log(theList)
// theList.pop()
// console.log("Remove Last Letter", theList)

// let tittle = document.getElementById("tittle");
// console.log("Type of Tittle is", typeof tittle);
// console.log("Tage Name is",tittle.tagName);
// console.log("",tittle.id);
// console.log(tittle.textContent);



// let addStu = document.getElementById("Addstudent")
// addStu.addEventListener('click',function () {
// let userinput = document.querySelector("#userinput")
// let listOfStu = document.querySelector("#userList")
// let li = document.createElement('li');
// li.textContent = userinput.value;
// listOfStu.appendChild(li)
// let text = document.createElement('span');
// text = userinput.value
// userinput.value = ""
// let delBtn = document.createElement("Button")
// delBtn.textContent = "Delete"
// li.appendChild(delBtn) 
// delBtn.addEventListener('click', function (){
//     li.remove()
// })
// let editBtn = document.createElement("Button")
// editBtn.textContent = "Edit"
// li.appendChild(editBtn)
// editBtn.addEventListener('click', function(){
//     userinput.value = text;
//     li.remove()
// })
// });

// --------------- To Do List ------------------

let AddTask= document.querySelector("#AddTask")
AddTask.addEventListener('click', function(){
    let input = document.getElementById("userInput")
    let toDoList = document.getElementById("TodoList")
    let li = document.createElement('li')
    li.textContent = input.value;
    toDoList.appendChild(li)
    let text = document.createElement('span');
text = input.value
    input.value = ""
let checkbox = document.createElement('input');
    checkbox.type = "checkbox";
    li.appendChild(checkbox);
    let icon = document.createElement("i")
    icon.className= "fa-solid fa-trash";
    li.appendChild(icon)
    // delBtn.textContent= icon.value
icon.addEventListener('click', function(){
    li.remove();
})
let editBtn = document.createElement("Button")
editBtn.textContent = "Edit"
li.appendChild(editBtn)
editBtn.addEventListener('click', function(){
    input.value = text;
    li.remove()
})

})

























