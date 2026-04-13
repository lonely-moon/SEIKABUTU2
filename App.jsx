//ーーーReactの準備ーー
//文字の意味ーReactという大きな道具箱から「データの変化を管理する部品」を借りてくる命令
//用途ーアプリの中で数字や文字などの後から変わるデータを扱えるようにするため
//import~ ~を持ち込む、輸入するー外部の部品を使う時に必ず書く
//{useState}ー「状態(State)を使う」という名前の部品、データの保存と更新を担当
//fromー「~から」という意味。どこからその部品を持ってくるかを指定します
//'react'ーーReactというプログラムの本体（土台）がおいてある場所
import {useState} from 'react'


//ーーーアプリの本体を宣言するーーー
//文字の意味ーアプリの中身（本体）を定義し、外の画面に「出荷」できるようにする命令
//用途ーここから下の{}のなかにコードを実際のスマホ画面として映し出すため
//exportー「出荷する、外で浸かるようにするため」
//defaultー「このファイルの中でこれがメイン（基本）ですよという印
//functionーー機能、命令のまとまりのこと。ここでは、Appという名前の機能を作っている
//Appーこのアプリの名前
export default function App() {

//定義ーデータを記憶する棚を作る　
//用途ー入力された文字（text)を保存し、リモコン(setText)で中身を変えるため
//useState("")
//今回の数字(0)やスイッチ(false)ではなく、文字（"")をしまうための棚を用意している
const [text,setText] =useState("")


const[items,setItems] =useState([]);
//itemsー項目（複数形）という意味
//[]ー配列（リスト）を意味するかっこ、今はからっぽ

//ボタンを押した時の仕事を決める
const handleClick=() =>{

  //(ここだけ、空っぽの時は追加しないようにif文を足した
  if (text !=="") {
    setItems([...items,text]);
    //[...items]ー今までのリストの中身を全部広げていれるというコード
    //textーそこに新しく打ち込んだ文字を付け加える

    setText("");
  }
};
//handleClickーークリックを扱う(ハンドル）という名前の命令


//意味ーこのアプリが画面に何を表示するかを決定し、お返しする命令
//用途ーこの後の()の中に書いた見た目のパーツをスマホの画面にレンダリング（描画)するため
//returnー[(結果を)を返す、出力する」という意味、関数が画面に表示する内容を確定させる
//()ーreturnーreturnする内容が複数行に渡る時にそれらをひとまとめにするためのかっこ
return(



<div style={styles.container}><h1 style={styles.title}>My ToDo App</h1>

<div style={styles.inputArea}>
  <input
  style={styles.input}
  type="text"
  value={text}
  onChange={(e) => setText(e.target.value)}
  />
  {/*意味ー文字を入力する欄(imput)を作る*/}
  {/*onChangeー文字が打ち込まれるたびに動くスイッチ*/}
  {/*setTextー入力された文字をリアルタイムで棚(text)に保存するリモコン*/}


  <button style={styles.button} onClick={handleClick}>
    追加
  </button>
  {/*buttonーボタンそのもの*/}
  {/*onClickークリックしたときにいう合図*/}
  {/*{handleClick} ーさっき上で決めた「仕事」をここで呼び出す*/}
</div>

<p style={styles.subText}>入力された文字:{text}</p>
{/*意味ー棚(text)の中身をリアルタイムで画面に映し出す*/}
{/*用途ーユーザーが今、何を売っているかを見えるかするため*/}
{/*これがないと、リスト画面に映らない*/}

<ul style={styles.list}>
  {items.map((item,index) => (
    <li key={index} style={styles.listItem}>{item}</li>
  ))}
  </ul>
</div>
);
}//Appの終わり



//ーーーーデザインの設定（Webサイト用)ーーー
//stylesheet,createは問わず、直接「デザインの塊を作る」
const styles={
  container:{
    display:'flex',//意味ー中身を整列にさせるモードにする
    flexDirection:'column',//意味ー中身を縦に並べる
    alignItems:'center',//意味ー左右の真ん中に寄せる
    paddingTop:'60px',//意味ー少し上に余裕を持たせる
    height: '100vh',//画面の高さいっぱいに広げる
    backgroundColor: '#f5f7fa',//意味ー背景を少しグレーにして高級感を出す
    fontFamily: 'sans-serif',//意味ー文字の形を整える
    width:'100%',
  },
  title:{
    color:'#333333',//意味ー文字の色を濃いグレー(#333333)にする
    marginBottom:'20px',//意味ー下の要素との間に20pxの隙間を開ける
  },
  inputArea:{
    display:'flex',//意味ー入力欄とボタンを横並びにさせるモードにする
    gap:'10px',//意味ー横並びにした要素の間に隙間を開ける
    marginBottom:'20px',//下の要素との間に20pxの隙間を開ける
  },
  input:{
    padding:'12px',//意味ー枠の内側に12pxの余白を作って、文字を打ちやすくする
    borderRadius:'8px',//意味ー枠の角を8px分だけ丸くする
    border:'2px solid #ddd',//意味ー1pxの太さで薄いグレー(#ddd)の枠線を引く
    width:'200px',//意味ー入力欄の横幅を200pxにする
    fontSize:'16px',//意味ー入力する文字のサイズを16pxにする
    backgroundColor:'#ffebee',
    color:'#333333',
  },
  button:{
    padding:'10px 20px',//意味ーボタンの内側に「上下10pxか、左右20px」の余白を作る
    backgroundColor:'#4CAF50',//意味ーボタンの背景色を緑色(#4CAF50)にする
    color:'#ffffff',//意味ーボタンの色を白にする
    border:'none',//意味ーボタンに最初からついている標準の枠線を消す
    borderRadius:'8px',//意味ーボタンの角を8px分だけ丸くする
    fontWeight:'bold',//意味ーボタンの文字を太字にする
    cursor:'pointer',//意味ーマウスを乗せた時に、矢印から「指のマーク」に変える
  },
  subText:{
    color:'#666666',//意味ー文字の色を少し薄いグレー(#888)にする
    fontSize:'14px',//意味ー文字の大きさを少し小さめの14pxにする
    marginBottom:'10px',
  },
  list:{
    listStyle:'none',//意味ーリストの先頭につく「・」のマークを消す
    padding:0,//意味ーリストが標準で持っている内側の余白を0にして無くす
    width:'300px',//意味ーリスト全体の横幅を300pxにする
  },
  listItem:{
    backgroundColor:'#ffffff',//意味ーリストの1つ1つの背景色を白(#ffffff)にする
    color:'#333333',
    padding:"15px", //意味ー内側に15pxの余白を作って、カードみたいな見た目にする
    marginBottom:'10px',//意味ー下のリストとの間に10pxの隙間を開ける
    borderRadius:'8px',//意味ーリストの角を8px分だけ丸くする
    boxShadow:'0 2px 5px rgba(0,0,0,0.1)',//意味ーうっすらと影をつけて、ふわっと浮いているように見せる
  }
};