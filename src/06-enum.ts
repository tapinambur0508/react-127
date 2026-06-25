enum Status {
  Active = "Active",
  Paused = "Paused",
  Disabled = "Disabled",
  Pending = "Pending",
}

// const status: Status = Status.Active;
// console.log(status);

const status: Status = Status.Paused; // const status: Status = "Paused"; // Error

enum ResponseStatus {
  OK = 200,
  NotFound = 404,
  Conflict = 409,
  InternalServerError = 500,
}

const responseStatus: ResponseStatus = ResponseStatus.Conflict;
console.log(responseStatus); // 409

type Role = "Admin" | "User";

const role: Role = "Admin";
