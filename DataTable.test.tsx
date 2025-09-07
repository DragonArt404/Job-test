import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import '@testing-library/jest-dom'; // Import jest-dom matchers
import { DataTable } from './DataTable';
import type { Column } from './DataTable';

type Person = { name: string; age: number; };

const columns: Column<Person>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
];

const data: Person[] = [
  { name: 'Alice', age: 25 },
  { name: 'Bob', age: 30 }
];

// (Optional: Add this line to be sure types load)
/// <reference types="@testing-library/jest-dom" />

describe('DataTable', () => {
  it('renders data', () => {
    render(<DataTable<Person> data={data} columns={columns} />);
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('25')).toBeInTheDocument();
    expect(screen.getByText('Bob')).toBeInTheDocument();
    expect(screen.getByText('30')).toBeInTheDocument();
  });

  it('shows loading', () => {
    render(<DataTable<Person> data={[]} columns={columns} loading />);
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });
});
