import { useState } from 'react';
import { demo_backend } from 'declarations/demo_backend';
import { Button } from './components/ui/button';


function App() {
  const [greeting, setGreeting] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const name = event.target.elements.name.value;
    demo_backend.greet(name).then((greeting) => {
      setGreeting(greeting);
    });
    return false;
  }

  return (
    <main>
      <h1 className="text-3xl font-bold underline">
        Hello world!
      </h1>
      <Button variant="link">
        Submit
      </Button>
    </main>
  );
}

export default App;
