import React, { useState } from 'react';
import { Meta, StoryObj } from '@storybook/react-webpack5';
import { InputField } from './InputField';

const meta: Meta<typeof InputField> = {
  title: 'Components/InputField',
  component: InputField,
};
export default meta;

type Story = StoryObj<typeof InputField>;

export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState('');
    return <InputField {...args} value={value} onChange={(e) => setValue(e.target.value)} />;
  },
  args: {
    label: 'Username',
    placeholder: 'Enter your username',
    helperText: 'Max 10 characters',
  },
};
