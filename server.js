const express = require('express');
const cors = require('cors');
const app = express();

/* CORS(Cross-Origin Resource Sharing)対応 */
app.use(cors());
/* フロント側で送信されてきた文書(json形式)をバックエンド側で読み取れるようにする*/
app.use(express.json());

let tasks = []; // 簡易的にメモリ保存

// 取得
app.get('/tasks', (req, res) => {
    /* tasks配列をJson形式に変換してクライアント(ブラウザ？)に返す*/
    res.json(tasks);
  });

// 追加
app.post('/tasks', (req, res) => {
    /*task変数でデータで保持 */
    /*id: date.now() -> 現在時刻をミリ単位で取得する。これによりidは一意のものになる */
    /*text: フロントから送られてきたtextをそのまま取得 */
    const task = { id: Date.now(), text: req.body.text };
    /*tasks配列にtask変数の情報を追加 */
    tasks.push(task);
    /*task変数の情報をフロントに返却。これによりフロント側でidの情報が取得される */
    res.json(task);
  });

  // 削除
app.delete('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    tasks = tasks.filter(task => task.id !== id);
    res.json({ message: '削除完了' });
  });
  
  app.listen(3000, () => {
    console.log('サーバー起動: http://localhost:3000');
  });
  