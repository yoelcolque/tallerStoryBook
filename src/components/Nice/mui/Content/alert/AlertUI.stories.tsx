import type { Meta, StoryObj } from '@storybook/react-vite';
import AlertUI from './AlertUI';

const meta= {
  title: 'Components/Alert',
  component: AlertUI,
} satisfies Meta<typeof AlertUI> ;

export default meta;
type Story = StoryObj<typeof AlertUI>;

export const Primary: Story = {
  args: {severity:'info', text:"texto"},
};

export const Success: Story = {
    args: {severity:'success', text:"OK...enviado"},
};

export const Error: Story = {
    args: {severity:'error', text:"Error..."},
  };