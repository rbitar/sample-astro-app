import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

import { Button } from '#/components/ui/button';

type CounterProps = {
  initial?: number;
};

// An interactive React "island": Astro renders it to HTML on the server,
// then hydrates it in the browser because of the `client:*` directive used in index.astro.
export default function Counter({ initial = 0 }: CounterProps) {
  const [count, setCount] = useState(initial);

  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="icon-lg" aria-label="Decrement" onClick={() => setCount((c) => c - 1)}>
        <Minus />
      </Button>
      <span className="min-w-24 text-sm font-medium tabular-nums" aria-live="polite">
        Count is {count}
      </span>
      <Button variant="outline" size="icon-lg" aria-label="Increment" onClick={() => setCount((c) => c + 1)}>
        <Plus />
      </Button>
    </div>
  );
}
