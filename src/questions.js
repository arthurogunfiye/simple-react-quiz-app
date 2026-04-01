export default [
  {
    id: 'q1',
    text: 'Which of the following definitions best describes React.js?',
    answers: [
      'A library to build user interfaces with help of declarative code.',
      'A library for managing state in web applications.',
      'A framework to build user interfaces with help of imperative code.',
      'A library used for building mobile applications only.'
    ]
  },
  {
    id: 'q2',
    text: 'What purpose do React hooks serve?',
    answers: [
      'Enabling the use of state and other React features in functional components.',
      'Creating responsive layouts in React applications.',
      'Handling errors within the application.',
      'Part of the Redux library for managing global state.'
    ]
  },
  {
    id: 'q3',
    text: 'Can you identify what JSX is?',
    answers: [
      'A JavaScript extension that adds HTML-like syntax to JavaScript.',
      'A JavaScript library for building dynamic user interfaces.',
      'A specific HTML version that was explicitly created for React.',
      'A tool for making HTTP requests in a React application.'
    ]
  },
  {
    id: 'q4',
    text: 'What is the most common way to create a component in React?',
    answers: [
      'By defining a JavaScript function that returns a renderable value.',
      'By defining a custom HTML tag in JavaScript.',
      'By creating a file with a .jsx extension.',
      'By using the "new" keyword followed by the component name.'
    ]
  },
  {
    id: 'q5',
    text: 'What does the term "React state" imply?',
    answers: [
      'An object in a component that holds values and may cause the component to render on change.',
      'The lifecycle phase a React component is in.',
      'The overall status of a React application, including all props and components.',
      'A library for managing global state in React applications.'
    ]
  },
  {
    id: 'q6',
    text: 'How do you typically render list content in React apps?',
    answers: [
      'By using the map() method to iterate over an array of data and returning JSX.',
      'By using the for() loop to iterate over an array of data and returning JSX.',
      'By using the forEach() method to iterate over an array of data and returning JSX.',
      'By using the loop() method to iterate over an array of data and returning JSX.'
    ]
  },
  {
    id: 'q7',
    text: 'Which approach can NOT be used to render content conditionally?',
    answers: [
      'Using a the #if template syntax.',
      'Using a ternary operator.',
      'Using the && operator.',
      'Using an if-else statement.'
    ]
  },
  {
    id: 'q8',
    text: 'What does my-react-app refer to in the following command? - npm create vite@latest my-react-app -- --template react',
    answers: [
      'The name you want to use for the new app',
      'A reference to an existing app',
      'The type of app to create',
      'The name of the library used to build the app'
    ]
  },
  {
    id: 'q9',
    text: 'What command is used to start the React local development server?',
    answers: ['npm run dev', 'npm build', 'npm serve', 'npm start']
  },
  {
    id: 'q10',
    text: 'What is the default local host port that Vite uses for a React development server?',
    answers: ['5173', '8080', '5000', '3000']
  },
  {
    id: 'q11',
    text: 'What is the children prop?',
    answers: [
      'A property that lets you nest components in other components',
      'A property that lets you set an object as a property',
      'A property that adds child values to state',
      'A property that lets you pass data to child components'
    ]
  },
  {
    id: 'q12',
    text: 'A copy of the "real" DOM that is kept in memory is called what?',
    answers: ['Virtual DOM', 'DOM', 'Shadow DOM', 'React DOM']
  },
  {
    id: 'q13',
    text: 'When rendering a list using the JavaScript map() method, what is required for each element rendered?',
    answers: ['key', 'data', 'index', 'id']
  },
  {
    id: 'q14',
    text: 'How can you optimize performance for a function component that always renders the same way?',
    answers: [
      'Wrap it in the React.memo higher-order component',
      'Use the useReducer hook',
      'Use the useMemo hook',
      'Use the shouldComponentUpdate lifecycle method'
    ]
  },
  {
    id: 'q15',
    text: 'What props will be available to the following component - <Car {...props}/>?',
    answers: [
      'All of them',
      'Only static ones',
      'Only updated ones',
      'Children'
    ]
  },
  {
    id: 'q16',
    text: 'What is a common use case for ref?',
    answers: [
      'To directly access a DOM node',
      'To bind the function',
      'To refer to another Javascript file',
      'To refer to a function'
    ]
  }
];
