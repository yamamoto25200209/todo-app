const API_URL = "http://localhost:3000/tasks";

async function fetchTasks() {
/* 戻り値はRedponseオブジェクト。リクエストが成功したかなどをプロパティとして持っている */
  const res = await fetch(API_URL);
  /* ResPonseオブジェクト。res.json() -> レスポンス本文を JSON として取得 */
  const tasks = await res.json();
  const list = document.getElementById('taskList');
  /*listの中身を初期化(前のlistの値を削除) */
  list.innerHTML = '';
  /*tasksの配列の要素数だけfor文を回す */
  tasks.forEach(task => {
    const li = document.createElement('li');
    li.textContent = task.text;
    const btn = document.createElement('button');
    btn.textContent = "削除";
    btn.onclick = () => deleteTask(task.id);
    /*上の処理で追加したbtnとliをtasklistに追加 */
    li.appendChild(btn);
    list.appendChild(li);
  });
}

/*async -> 非同期関数 */
async function addTask() {
    /*getElementById(A) -> Aと一致するidのプロパティをもつ(構造体のような) */
  const input = document.getElementById('taskInput');
  const addInputValue = input.value + "を行う予定";
  /*サーバー側へHTTP送信を行う関数 */
  /*サーバーへ送る処理情報は
  「HTTPメソッド」「header情報」「body情報」がある */
  await fetch(API_URL, {
    /*Server.jsのPOST(追加送信)への処理 */
    method: 'POST',
    /*header情報 */
    /*Content-Type で「送信データの形式」 */
    /*appcication/json -> サーバー側は「これはJSON形式のデータ」と認識 */
    headers: { 'Content-Type': 'application/json' },
    /*body情報 */
    /*JSON.stringify(A)メソッドはAをJSON形式の文字列に変換 */
    body: JSON.stringify({ text: addInputValue })
  });
  input.value = '';
  fetchTasks();
}

async function deleteTask(id) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  fetchTasks();
}

fetchTasks();
