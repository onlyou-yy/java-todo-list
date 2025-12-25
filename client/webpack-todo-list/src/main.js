import "./index.css";
import logo from "./logo.jpg";
const inputEl = document.querySelector("#inputEl");
const listContainer = document.querySelector("#listContainer");
const addBtn = document.querySelector("#addBtn");
const header = document.querySelector("header");
const headerTitle = document.querySelector("header h1");

const logoImg = document.createElement("img");
logoImg.src = logo;
logoImg.classList.add("logo");
header.insertBefore(logoImg, headerTitle);

// {content:"内容",status:0-待处理，1-已完成}
let todoList = [];

// 添加事件监听器
addBtn.addEventListener("click", addTodoItem);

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
  const editBtn = document.createElement("button");
  const deleteBtn = document.createElement("button");

  item.classList.add("todo-item");
  btnWrap.classList.add("btn-wrap");
  itemData.el = contentEl;
  contentEl.innerText = itemData.content;
  editBtn.innerText = "edit";
  deleteBtn.innerText = "delete";

  // 添加事件监听器
  editBtn.addEventListener("click", () => editTodoItem(itemData.id));
  deleteBtn.addEventListener("click", () => deleteTodoItem(itemData.id));

  btnWrap.appendChild(editBtn);
  btnWrap.appendChild(deleteBtn);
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
