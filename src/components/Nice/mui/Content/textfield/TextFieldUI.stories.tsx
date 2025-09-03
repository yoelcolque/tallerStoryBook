import type { Meta, StoryObj } from '@storybook/react-vite';
import TextFieldUI from './TextFieldUI';

const meta: Meta<typeof TextFieldUI> = {
  title: 'Components/TextFieldUI',
  component: TextFieldUI,
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: 'text',
      description: 'Label del TextField',
    },
    icon: {
      control: 'text',
      description: 'Nombre del ícono (pasado a Iconify)',
    },
    color: {
      control: { type: 'select' },
      options: ['error', 'primary', 'secondary', 'success', 'info', 'warning'],
      description: 'Color del TextField e ícono',
    },
    span: {
      control: 'text',
      description: 'Texto de ayuda (helperText)',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    text: 'Nombre',
    icon: 'mdi:account',
    color: 'primary',
    span: 'Escribe tu nombre aquí',
  },
};

export const ErrorState: Story = {
  args: {
    text: 'Email',
    icon: 'mdi:email',
    color: 'primary',
    span: 'Escribe correo electronico @example',
  },
};
