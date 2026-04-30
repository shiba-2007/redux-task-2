// import React from 'react'
// import TodoApp from './todoApp'

// function App() {
//   return (
//     <>
//     <TodoApp/>
//     </>
//   )
// }

// export default App


// import { useSelector, useDispatch } from "react-redux";
// import { increment, decrement } from "./counterSlice";

// function App() {

//   const count = useSelector((state) => state.counter.value);
//   const dispatch = useDispatch();

//   return (
//     <div>
//       <p>Redux Counter</p>

//       <h2>{count}</h2>

//       <button onClick={() => dispatch(increment())}>
//         Increment
//       </button>

//       <button onClick={() => dispatch(decrement())}>
//         Decrement
//       </button>
//     </div>
//   );
// }

// export default App;

import { useSelector, useDispatch } from "react-redux";
import { addTodo, removeTodo } from "./actions";

function App() {

  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  return (
    <div>

      <h2>Todo List</h2>

      <button onClick={() => dispatch(addTodo("Learn Redux"))}>
        Add Todo
      </button>

      {todos.map((todo, index) => (
        <div key={index}>
          {todo}
          <button onClick={() => dispatch(removeTodo(index))}>
            Delete
          </button>
        </div>
      ))}

    </div>
  );
}

export default App;