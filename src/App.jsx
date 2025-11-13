import { useState } from "react"

function App() {

  const [formData, setFormData] = {
    author: '',
    title: '',
    body: '',
    public: ''
  }


  return (
    <>

      <form action="" >


        <label>
          <h3>nome autore</h3>
          <input type="text" />
        </label>

        <br />
        <label> <h3>titolo articolo</h3>
          <input type="text" />
        </label>

        <br />

        <label> <h3>testo dell'articolo</h3>
          <input id="texto" type="text" />
        </label>
        <br />

        <label> <h3>spunta la casella se vuoi pubblicare l'articoloo, altrimenti rimane una bozza</h3>
          <input type="checkbox" />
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
