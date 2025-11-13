import { useState } from "react"
import axios from "axios";

function App() {

  const [formData, setFormData] = useState({
    author: '',
    title: '',
    body: '',
    public: ''
  })

  function Spedizione(e) {
    e.preventDefault()

    console.log(formData);




  }



  return (
    <>

      <form action="" onSubmit={Spedizione}>


        <label>
          <h3>nome autore</h3>
          <input name="author" type="text" onChange={(e) => setFormData({ ...formData, author: e.target.value })} />
        </label>

        <br />
        <label> <h3>titolo articolo</h3>
          <input name="title" type="text" onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
        </label>

        <br />

        <label> <h3>testo dell'articolo</h3>
          <textarea name="body" id="texto" type="text" onChange={(e) => setFormData({ ...formData, body: e.target.value })} />
        </label>
        <br />

        <label> <h3>spunta la casella se vuoi pubblicare l'articoloo, altrimenti rimane una bozza</h3>
          <input name="public" type="checkbox" onChange={(e) => setFormData({ ...formData, public: e.target.checked })} />
        </label>
        <br />
        <br />
        <br />
        <br />
        <button type="submit">pubblica articolo</button>
      </form>



    </>

  )
}

export default App
