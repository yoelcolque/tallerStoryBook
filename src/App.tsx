import './App.css'
import BuggyShowcase from './components/Bug/BuggyShowcase1'
import BuggyShowcaseRefactor from './components/Nice/BuggyShowcase'
import ThemeProvider from './theme/ThemeProvider'

function App() {

  return (
    <ThemeProvider>
      <BuggyShowcase/>
      <BuggyShowcaseRefactor></BuggyShowcaseRefactor>
    </ThemeProvider>
  )
}

export default App
