import React, { useState, ChangeEvent } from 'react';
import { Meta, StoryObj } from '@storybook/react-webpack5'; // ✅ updated to react-webpack5
import { InputField } from '../components/InputField';

const meta: Meta<typeof InputField> = {
  title: 'Task1/InputField',
  component: InputField,
};
export default meta;

type Story = StoryObj<typeof InputField>;

// -------- Default Input --------
export const Default: Story = {
  render: () => {
    const [value, setValue] = useState('');
    return (
      <div className="p-6 max-w-sm mx-auto">
        <InputField
          label="Default Input"
          placeholder="Type here..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          helperText="This is a helper text"
        />
      </div>
    );
  },
};

// -------- Outlined Variant --------
export const Outlined: Story = {
  render: () => {
    const [value, setValue] = useState('');
    return (
      <div className="p-6 max-w-sm mx-auto">
        <InputField
          label="Outlined Input"
          placeholder="Type something..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          variant="outlined"
          size="md"
        />
      </div>
    );
  },
};

// -------- Filled Variant with Clear Button --------
export const FilledWithClear: Story = {
  render: () => {
    const [value, setValue] = useState('Hello');
    return (
      <div className="p-6 max-w-sm mx-auto">
        <InputField
          label="Filled Input"
          placeholder="Enter text..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          variant="filled"
          size="md"
          clearButton
          helperText="You can clear this input"
        />
      </div>
    );
  },
};

// -------- Password Toggle Input --------
export const PasswordInput: Story = {
  render: () => {
    const [value, setValue] = useState('');
    return (
      <div className="p-6 max-w-sm mx-auto">
        <InputField
          label="Password"
          placeholder="Enter password"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          variant="outlined"
          size="md"
          passwordToggle
        />
      </div>
    );
  },
};

// -------- Invalid Input --------
export const InvalidInput: Story = {
  render: () => {
    const [value, setValue] = useState('');
    return (
      <div className="p-6 max-w-sm mx-auto">
        <InputField
          label="Invalid Input"
          placeholder="Type something..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          invalid
          errorMessage="This field is required"
        />
      </div>
    );
  },
};
