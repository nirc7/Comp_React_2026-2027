import { useParams } from "react-router";

export default function Page3(props) {
  const { userId } = useParams();
  return (
    <div>
      <h3>Page3</h3>
      user id = {userId}
    </div>
  )
}
