const foodData = [
  {
    name: "kitfo",
    price: 45.767,
    discription: "is very deletios food",
  },
  {
    name: "xibs",
    price: 478.9,
    discription: "is very good food",
  },
  {
    name: "katto",
    discription: "is very interesting food",
    price: 40,
  },
].map((e, i) => {
  e.id = i;
  return e;
});
export default foodData;
