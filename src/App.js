import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.css';
function App() {
    function send(formData)
    {

        const title = formData.get("title")
        const type = formData.get("type")
        console.log("tytul: "+title + "; rodzaj: " +type)
    }


  return (


    <div className="body">
     <form className={""} action={send}>
         <div className={"form-group"}>
         <label className={"form-label"}>Tytuł Filmu</label>
         <input className={"form-control"} name={"title"}/>
         </div>
         <div className={"form-group"}>
             <label className={"form-label"}>Rodzaj</label>
         <select className={"form-select"} name={"type"}>
             <option value={0}> </option>
             <option value={1}>Komedia</option>
             <option value={2}>Obyczajowy</option>
             <option value={3}>Sensacyjny</option>
             <option value={4}>Horror</option>
         </select>
         </div>
        <button className={"btn btn-primary"} type={"submit"}>Wyślij</button>
     </form>
    </div>
  );
}

export default App;
