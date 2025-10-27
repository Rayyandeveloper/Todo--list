let ul = document.getElementById("ul");

    function addTodo() {
      let input = document.getElementById("input");
      if (input.value == "") {
        alert("Please insert something!");
      } else {
        ul.innerHTML += `
        <li>
          <input type="text" value="${input.value}" disabled/>
          <button onclick="edit(event)">Edit</button>
          <button onclick="del(event)">Del</button>
        </li>`;
        input.value = "";
      }
    }

    function enter() {
      if (event.key == "Enter") {
        addTodo();
      }
    }

    function edit(event) {
      let editInput = event.target.parentNode.childNodes[1];
      editInput.disabled = false;
      editInput.focus();
      let editBtn = event.target;
      editBtn.innerHTML = "Update";
      editBtn.setAttribute("onclick", "update(event)");
    }

    function update(event) {
      let editInput = event.target.parentNode.childNodes[1];
      editInput.disabled = true;
      let editBtn = event.target;
      editBtn.innerHTML = "Edit";
      editBtn.setAttribute("onclick", "edit(event)");
    }

    function del(event) {
      event.target.parentNode.remove();
    }

    function clearAll() {
      ul.innerHTML = "";
    }