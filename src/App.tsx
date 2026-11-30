
import { useState } from 'react';
import './App.css';
import { MenuTabs } from './features/menu/components/menu-tabs';
import type { MenuItem } from './tyeps/menu';
import { supabase } from './lib/supabase';

function App() {
  const [selectedItems, setSelectedItems] = useState<MenuItem[]>([]);

  const handleAddItem = (item: MenuItem) => {
    setSelectedItems((previous) => [...previous, item]);
  };
console.log("supabase", supabase);


  return (
    <main className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-6xl space-y-8">

        <header>
          <h1 className="text-3xl font-bold">
            Friends Food Orders 🍔
          </h1>

          <p className="text-muted-foreground">
            Choose your breakfast or lunch.
          </p>
        </header>

        <MenuTabs onAdd={handleAddItem} />

        <section className="rounded-lg border p-4">
          <h2 className="text-xl font-semibold">
            My Order ({selectedItems.length})
          </h2>

          {selectedItems.map((item, index) => (
            <p key={`${item.id}-${index}`}>
              {item.name} — EGP {item.price}
            </p>
          ))}

          <p className="mt-4 font-bold">
            Total: EGP{" "}
            {selectedItems.reduce(
              (total, item) => total + item.price,
              0
            )}
          </p>
        </section>

      </div>
    </main>
  );
  
}

export default App
