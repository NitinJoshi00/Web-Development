import './style.css'

function List(props) {
  const categories = props.categories;
  const items = props.items;

  const listItems = items.map((item) => <li>{item}</li>);

  return (
    <>
      <h2 className="heading">{categories}</h2>
      <ul className="item">{listItems}</ul>
    </>
  );
}

export default List;
