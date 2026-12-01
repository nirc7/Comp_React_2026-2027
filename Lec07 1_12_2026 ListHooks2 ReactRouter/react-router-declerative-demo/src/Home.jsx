import { useNavigate } from "react-router";

export default function Home(props) {
  const naviagte = useNavigate();

  return (
    <div>
      <h3>Home</h3>
      <button onClick={() => naviagte('about')}>go 2 About</button>
    </div>
  )
}
