
// function work() {
//     const put = document.getElementById('input')
// const well = document.getElementById('butt')
// const item = document.getElementById('it')
// well.addEventListener('click', function () {
//     const text = put.value.trim();
//     if (text !== "") {
//         const la = document.createElement('li')
//         la.textContent=text
//         item.appendChild(la)
//         put.value = ""
//     }

// })

//  let del = document.createElement("button");
//   del.innerText = "Delete";
//   del.onclick = function() {
//         li.remove();}
    
// }
function addItem(){

  const input = document.getElementById("input");

  const li = document.createElement("li")
  const span = document.createElement("span");
  span.innerText = input.value;

  // Edit button
  const editBtn = document.createElement("button");
  editBtn.innerText = "Edit";

  editBtn.onclick = function() {
    const updated = prompt("Edit ", span.innerText);

    if(updated !== null) {
      span.innerText = updated;
    }
  };

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";
  deleteBtn.onclick = function() {
    li.remove();
  };

  li.appendChild(span);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);

  document.getElementById("list").appendChild(li);

  input.value = "";
}

