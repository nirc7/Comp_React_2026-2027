import { Link, Outlet } from 'react-router';

export default function Root(props) {
  return (
    <>
      <h3>Root</h3>
      <div>
        <Link style={{ margin: 10 }} to="page1">page1</Link> |
        <Link style={{ margin: 10 }} to="page2">page2</Link> |
        <Link style={{ margin: 10 }} to="page3/7">page3</Link>  <br />
        before
        <Outlet />
        after
      </div>
    </>
  )
}
