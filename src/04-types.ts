/**
 * - Union
 * - Літеральні типи ( "small", "medium", "large", "extralarge")
 */

{
  let username: string | number;
  username = "Mary";
  username = 10;
  username = true;

  if (typeof username === "string") {
    username.toUpperCase();
  } else {
    username.toExponential(2);
  }
}

{
  interface Student {
    name: string;
    age: number;
    course: string;
    readonly averageMark: number;
    isOnline: boolean;
    university: string;
    promocode?: string;
  }

  let student: Student | null;

  if (student === null) {
    console.log("Loading");
  }

  student = {
    name: "Dave",
    age: 20,
    course: "Bachelor",
    averageMark: 80.5,
    isOnline: false,
    university: "Neoversity",
  };
}

{
  let array1: (number | string | boolean)[] = ["Hello", 1, 2, 3, false];
}

{
  let activeStatus: "Active" = "Active";
  let number: 10;
  number = 10;
  number = 15;
}

{
  type Status = "Active" | "Paused" | "Disable";

  let status1: Status = "Disable";
  let status2: Status = "Active";
  status1 = "Pending";

  let number: 10 | 11 | 12 | 13 | 14 | 15;
  number = 10;
  number = 20;

  type IsManager = boolean;
  const isManager: IsManager = true;

  type Student = {
    name: string;
    age: number;
    course: string;
    readonly averageMark: number;
    isOnline: boolean;
    university: string;
    promocode?: string;
  };
}

{
  interface Student {
    name: string;
    age: number;
    course: string;
    readonly averageMark: number;
    isOnline: boolean;
    university: string;
    promocode?: string;
  }

  interface UpperStudent extends Student {
    role: "Admin" | "Student" | "User";
  }

  const upperStudent: UpperStudent = {
    name: "Dave",
    // age: 20,
    // course: "Bachelor",
    // averageMark: 80.5,
    // isOnline: false,
    // university: "Neoversity",
    role: "Admin",
  };
}
