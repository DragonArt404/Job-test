import { useState } from 'react';
import { InputField } from './InputField';
import type { InputFieldProps } from './InputField';

export default {
  title: 'Components/InputField',
  component: InputField,
  args: {
    label: 'Label',
    placeholder: 'Your input',
    helperText: 'Helper text',
    variant: 'outlined',
    size: 'md',
  },
  argTypes: {
    variant: { control: 'radio', options: ['filled', 'outlined', 'ghost'] },
    size: { control: 'radio', options: ['sm', 'md', 'lg'] },
  },
};

export const Default = (args: InputFieldProps) => {
  const [value, setValue] = useState('');
  return (
    <InputField {...args} value={value} onChange={(e) => setValue(e.target.value)} />
  );
};

export const Disabled = () => (
  <InputField label="Disabled" disabled placeholder="Can't edit" />
);

export const Error = () => (
  <InputField label="Error" invalid errorMessage="This is an error" />
);

export const Loading = () => (
  <InputField label="Loading" loading />
);

export const PasswordToggle = () => {
  const [value, setValue] = useState('');
  return (
    <InputField
      label="Password"
      type="password"
      showPasswordToggle
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
};

export const Clearable = () => {
  const [value, setValue] = useState('Clear me');
  return (
    <InputField label="Clearable" clearable value={value} onChange={(e) => setValue(e.target.value)} />
  );
};
