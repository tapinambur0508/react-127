import { useState } from "react";

import type { Cat } from "../../types/cat";

interface CatInfoProps {
  // cat: Cat;
  image: string;
  name: string;
  age: number;
  email: string;
  available: boolean;
}

function CatInfo({ image, name, age, email, available }: CatInfoProps) {
  const [likes, setLikes] = useState(0);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    console.log(event);
    alert("Meow to you too!");
    // setLikes(likes + 1);
    // setLikes(likes + 1);
    // setLikes(likes + 1);
    // setLikes(likes + 1);
    // setLikes(likes + 1);

    // setLikes((prevLikes) => prevLikes + 1);
    // setLikes((prevLikes) => prevLikes + 1);
    // setLikes((prevLikes) => prevLikes + 1);
    // setLikes((prevLikes) => prevLikes + 1);
    // setLikes((prevLikes) => prevLikes + 1);
    // console.log(likes);

    setLikes((prevLikes) => prevLikes + 1);
  };

  console.log(likes);

  return (
    <div>
      <img src={image} width="400px" alt={name} />
      <h3>{name}</h3>
      <p>{email}</p>
      <p>
        Age: <strong>{age}</strong>
      </p>
      <p>
        Available: <strong>{available ? "Yes" : "No"}</strong>
      </p>
      <button style={{ fontSize: "22px" }} onClick={handleClick}>
        &hearts; {likes}
      </button>
    </div>
  );
}

export default CatInfo;
