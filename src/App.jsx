import { useState } from "react"
import axios from "axios";

function App() {

  const linkDaChiamare = 'https://67c5b4f3351c081993fb1ab6.mockapi.io/api/posts'

  const [formData, setFormData] = useState({
    author: '',
    title: '',
    body: '',
    public: false
  })


  function Spedizione(e) {
    e.preventDefault()

    axios.post(linkDaChiamare, formData, {
      headers: { 'Content-Type': 'application/json' }
    })
      .then(budini => {
        console.log(budini);

        if (response.status === 201) { alert('complimenti il tuo articolo è stato pubblicato, e adesso tutti potranno sapere quanto sei inetto nella scrittura') }

        setFormData({
          author: '',
          title: '',
          body: '',
          public: false
        })
      })

      .catch((broccoli) => {
        console.log(broccoli.message)
        alert('mi dispiace ma il server non funziona perché Jonathan non è stato capace a programmare le cose come si deve, quindi per te solo broccoli :)')

      })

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
