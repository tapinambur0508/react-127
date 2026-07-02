import CatInfo from "./components/CatInfo/CatInfo";
import TagManager from "./components/TagManager/TagManager";

import CATS from "./cats.json";

function App() {
  // return <h1>Hello, React</h1>

  // return <img alt="Photo" width="200" height="200" />; //  <img alt="Photo" width="200" height="200"></img>
  // return <input />;

  // const name = "Dave";

  // return (
  //   <>
  //     <h1>Hello, {name.split("").join(":")}</h1>
  //     <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit reiciendis laudantium enim deleniti ipsam voluptate ipsum vitae ex aperiam magnam! Ut, dignissimos distinctio vel velit voluptate tempora nulla minima commodi!</p>

  //     {false}
  //     {null}
  //     {undefined}
  //     {""}

  //     {0}
  //   </>
  // )

  console.log(CATS);

  return (
    <>
      {/* <h1>Cat Books</h1> */}

      {/* {CATS.map((cat) => (
        <CatInfo key={cat.id} cat={cat} />
      ))} */}

      {/* <CatInfo 
        available // available={true}
        // available={false} 
        image="https://cataas.com/cat/says/Hello"
        name={"Mr. Whiskerson"} 
        email={"whiskerson@catmail.com"} 
        age={3} 
      /> */}

      <h1>Tag Manager</h1>

      <TagManager />
    </>
  );
}

export default App;
