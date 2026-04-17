const arr = [
  {
    id: 1,
    name: "awel",
  },
  {
    id: 2,
    name: "awel",
  },
  {
    id: 3,
    name: "awel",
  },
];
let arr2 = arr.map((e, i) => {
  if (i == 1) {
    e.name = "miftah";
  }
  return e;
});
console.log(arr2);
