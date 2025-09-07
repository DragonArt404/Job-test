import { useState } from "react";
import { InputField } from "./components/InputField";
import { DataTable } from "./components/DataTable";
import type { Column } from "./components/DataTable";

type User = { name: string; age: number; email: string; };

const data: User[] = [
  { name: "Alice", age: 25, email: "alice@example.com" },
  { name: "Bob", age: 30, email: "bob@example.com" },
];

const columns: Column<User>[] = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "age", title: "Age", dataIndex: "age", sortable: true },
  { key: "email", title: "Email", dataIndex: "email" },
];

export default function App() {
  const [input, setInput] = useState('');
  const [selected, setSelected] = useState<User[]>([]);

  return (
    <div className="max-w-lg mx-auto py-10 space-y-8">
      <h1 className="text-2xl font-bold">Demo UI</h1>
      <InputField
        label="Name"
        placeholder="Type your name"
        value={input}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value)}
        helperText="Please enter your name"
        clearable
        variant="outlined"
        size="md"
      />
      <DataTable<User>
        data={data}
        columns={columns}
        selectable
        onRowSelect={setSelected}
      />
      <pre>{JSON.stringify(selected, null, 2)}</pre>
    </div>
  );
}
