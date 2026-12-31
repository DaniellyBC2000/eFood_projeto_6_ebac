import { BrowserRouter } from 'react-router-dom'
import Router from './Route/route'
import GlobalStyle from './Global/globalStyle'

function App() {

  return (
    <>
    <BrowserRouter>
      <GlobalStyle />
      <Router />
    </BrowserRouter>
    </>
  )
}

export default App
