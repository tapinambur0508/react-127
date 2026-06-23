/**
 * - Прості типи: any, number, string, boolean, null, undefined
 * - Явна та неявна типізція. Виведення типів
 */

{
  let username: string;
  username = "Dave";
  username = 10;
  username = false;
  username.toUpperCase();
  username.unknown();
}

{
  let age: number = 20;
  age = "Hello";
  age.toPrecision(2);
  age.unknown();

  let var1: undefined;
  var1 = undefined;
  var1 = 10;

  let var2: null;
  var2 = null;
}

{
  let isOnline: boolean = false;
  isOnline = 5;
}

{
  const username: string = "Dave";
}

{
  let isOnline = false;
  isOnline = "Hello";
}

{
  let name: any = "Mary";
  name = 10;
  name = true;
  name.unknown();
}

{
  let name: unknown = "Mary";
  name = 10;

  if (typeof name === "number") {
    name.toPrecision(2);
  }
}
