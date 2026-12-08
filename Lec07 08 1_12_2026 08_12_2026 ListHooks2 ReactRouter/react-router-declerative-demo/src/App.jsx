
import './App.css'
import { Routes, Route, Link } from 'react-router';
import Home from './Home';
import About from './About';
import Menu from './Menu';
import User from './User';

function App() {

  let num = 7;

  return (
    <>
      <section id="center">
        <h3>Start</h3>

        <div>
          <Link to="/">Home</Link> |
          <Link to="/about">About</Link> |
          <Link to={"/menu/" + num}  >Menu</Link>
        </div>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/menu/:userId" element={<Menu />} />
          <Route path="/user" element={<User />} />
        </Routes>

        <h3>END</h3>
      </section>
    </>
  )
}

export default App
