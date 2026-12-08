'use strict';

const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

/** Load todo state from todos.json beside todo.js. */
function loadData() {
  if (!fs.existsSync(DATA_FILE)) {
    return { nextId: 1, items: [] };
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  const parsed = JSON.parse(raw);
  return {
    nextId: Number.isInteger(parsed.nextId) && parsed.nextId >= 1 ? parsed.nextId : 1,
    items: Array.isArray(parsed.items) ? parsed.items : [],
  };
}

/** Persist todo state to todos.json. */
function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

/** Print an error message and exit with status 1. */
function fail(message) {
  console.error(message);
  process.exit(1);
}

/** Parse a strictly positive integer task ID. */
function parseId(raw) {
  if (!raw || !/^\d+$/.test(raw)) {
    return null;
  }
  const id = Number(raw);
  return id >= 1 ? id : null;
}

/** Validate a YYYY-MM-DD calendar date without timezone shifting. */
function isValidDueDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) {
    return false;
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function handleAdd(args) {
  const title = args[0];
  if (typeof title !== 'string' || title.trim() === '') {
    fail('Lỗi: Tên việc không được rỗng.');
  }

  let due = null;
  if (args.length > 1) {
    if (args[1] !== '--due' || args.length !== 3 || !args[2]) {
      fail('Lỗi: Cú pháp đúng là add "<tên>" [--due YYYY-MM-DD].');
    }
    if (!isValidDueDate(args[2])) {
      fail(`Lỗi: Ngày hạn không hợp lệ (${args[2]}). Dùng dạng YYYY-MM-DD.`);
    }
    due = args[2];
  }

  const data = loadData();
  const item = { id: data.nextId, title, done: false };
  if (due) {
    item.due = due;
  }
  data.nextId += 1;
  data.items.push(item);
  saveData(data);
  console.log(`Đã thêm #${item.id}: ${item.title}`);
}

function handleList() {
  const data = loadData();
  if (data.items.length === 0) {
    console.log('Chưa có việc nào.');
    return;
  }
  const sorted = [...data.items].sort((a, b) => a.id - b.id);
  for (const item of sorted) {
    const mark = item.done ? 'x' : ' ';
    const dueText = item.due ? ` (hạn ${item.due})` : '';
    console.log(`#${item.id} [${mark}] ${item.title}${dueText}`);
  }
}

/** Load todo data and locate an item by raw ID argument, or fail. */
function loadItem(rawId) {
  const id = parseId(rawId);
  if (id === null) {
    fail('Lỗi: Cần nhập số thứ tự hợp lệ của việc.');
  }
  const data = loadData();
  const index = data.items.findIndex((entry) => entry.id === id);
  if (index === -1) {
    fail(`Lỗi: Không tìm thấy việc #${id}.`);
  }
  return { data, index, item: data.items[index] };
}

function handleDone(args) {
  const { data, item } = loadItem(args[0]);
  item.done = true;
  saveData(data);
  console.log(`Đã xong #${item.id}: ${item.title}`);
}

function handleRename(args) {
  const newTitle = args[1];
  if (typeof newTitle !== 'string' || newTitle.trim() === '') {
    fail('Lỗi: Tên việc mới không được rỗng.');
  }
  const { data, item } = loadItem(args[0]);
  item.title = newTitle;
  saveData(data);
  console.log(`Đã đổi tên #${item.id}: ${item.title}`);
}

function handleDelete(args) {
  const { data, index, item } = loadItem(args[0]);
  data.items.splice(index, 1);
  saveData(data);
  console.log(`Đã xóa #${item.id}: ${item.title}`);
}

function main() {
  const [command, ...args] = process.argv.slice(2);
  if (command === 'add') {
    handleAdd(args);
  } else if (command === 'list') {
    handleList();
  } else if (command === 'done') {
    handleDone(args);
  } else if (command === 'rename') {
    handleRename(args);
  } else if (command === 'delete') {
    handleDelete(args);
  } else {
    fail('Lỗi: Lệnh không hợp lệ. Dùng: add "<tên>", list, done <số>, rename <số> "<tên mới>", hoặc delete <số>.');
  }
}

main();
