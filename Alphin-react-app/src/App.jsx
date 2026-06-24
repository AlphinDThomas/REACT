import List from './List.jsx'

function App() {
  const fruits = [{ id: 1, name: "Apple", calories: 95 },
  { id: 2, name: "Banana", calories: 45 },
  { id: 3, name: "Orange", calories: 105 },
  { id: 4, name: "Coconut", calories: 159 },
  { id: 5, name: "Pineapple", calories: 37 }];


  const vegetables = [{ id: 6, name: "Avocado", calories: 45 },
  { id: 7, name: "celery", calories: 53 },
  { id: 8, name: "beans", calories: 101 },
  { id: 9, name: "Carrot", calories: 15 },
  { id: 10, name: "Cucumber", calories: 337 }];

  return (<>
    {fruits.length > 0 ? <List items={fruits} category="Fruits" /> : null}
    {vegetables.length > 0 ? <List items={vegetables} category="Vegetables" /> : null}
  </>);
}

export default App
