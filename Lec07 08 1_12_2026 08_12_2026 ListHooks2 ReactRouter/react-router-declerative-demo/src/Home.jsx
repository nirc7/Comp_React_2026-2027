import { useNavigate } from "react-router";

export default function Home(props) {
  const naviagte = useNavigate();

  const btnGo2UWD = () => {
    let userObj = {
      userId: 7,
      userName: 'avi'
    };

    naviagte('user', { state: userObj });
  }

  return (
    <div>
      <h3>Home</h3>
      <button onClick={() => naviagte('about')}>go 2 About</button> <br />
      <button onClick={btnGo2UWD}>go 2 User with data</button> <br />
    </div>
  )
}
