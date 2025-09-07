import { useState } from 'react';
import { DataTable } from './DataTable';
import type { Column } from './DataTable';

type Person = {
  name: string;
  age: number;
  job: string;
};

const columns: Column<Person>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
  { key: 'job', title: 'Job', dataIndex: 'job' }
];

const dummyData: Person[] = [
  { name: 'Alice', age: 25, job: 'Engineer' },
  { name: 'Bob', age: 30, job: 'Designer' },
  { name: 'Carol', age: 28, job: 'Manager' }
];

export default {
  title: 'Components/DataTable',
  component: DataTable,
};

export const Default = () => <DataTable<Person> data={dummyData} columns={columns} />;
export const Loading = () => <DataTable<Person> loading data={[]} columns={columns} />;
export const Empty = () => <DataTable<Person> data={[]} columns={columns} emptyMessage="Nothing here!" />;
export const Sortable = () => <DataTable<Person> data={dummyData} columns={columns} />;
export const Selectable = () => {
  const [selected, setSelected] = useState<Person[]>([]);
  return (
    <>
      <DataTable<Person>
        data={dummyData}
        columns={columns}
        selectable
        onRowSelect={setSelected}
      />
      <pre>{JSON.stringify(selected, null, 2)}</pre>
    </>
  );
};
