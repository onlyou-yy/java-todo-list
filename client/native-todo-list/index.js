const inputEl = document.querySelector("#inputEl");
const listContainer = document.querySelector("#listContainer");
// {content:"内容",status:0-待处理，1-已完成}
let todoList = [];
function addTodoItem() {
  const value = inputEl.value;
  if (!value.trim()) {
    alert("请输入内容");
    return;
  }
  const itemData = {
    id: todoList.length,
    content: value,
    status: 0,
    el: null,
  };
  addItemTemplate(itemData);
  inputEl.value = "";
}

function addItemTemplate(itemData) {
  todoList.push(itemData);
  const item = document.createElement("div");
  const contentEl = document.createElement("span");
  const btnWrap = document.createElement("div");

  item.classList.add("todo-item");
  btnWrap.classList.add("btn-wrap");
  itemData.el = contentEl;
  contentEl.innerText = itemData.content;
  btnWrap.innerHTML = `
    <button onclick="editTodoItem(${itemData.id})">edit</button>
    <button onclick="deleteTodoItem(${itemData.id})">delete</button>
  `;

  item.appendChild(contentEl);
  item.appendChild(btnWrap);
  listContainer.appendChild(item);
}

function editTodoItem(id) {
  const item = todoList.find((f) => f.id === id);
  const content = window.prompt(item.content, item.content);
  if (!content.trim()) {
    return;
  }
  item.content = content;
  item.el.innerText = content;
}

function deleteTodoItem(id) {
  const filter = todoList.filter((f) => f.id !== id);
  listContainer.innerHTML = "";
  for (let item of filter) {
    addItemTemplate(item);
  }
  todoList = filter;
}
