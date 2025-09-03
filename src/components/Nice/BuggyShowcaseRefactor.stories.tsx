import type { Meta, StoryObj } from '@storybook/react-vite';
import BuggyShowcaseRefactor from './RefactorBuggyShowcase';

const meta: Meta<typeof BuggyShowcaseRefactor> = {
  title: 'Components/BuggyShowcase',
  component: BuggyShowcaseRefactor,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Componente que muestra titulo, botones, un input y un texto de nota inferior.',
      },
    },
  },
  argTypes: {
    title: { control: 'text', description: 'Título principal del componente' },
    buttonLabelSend: { control: 'text', description: 'Texto del botón de envío' },
    buttonLabelDelete: { control: 'text', description: 'Texto del botón de eliminar' },
    note: { control: 'text', description: 'Texto inferior explicativo' },
    onButtonClickSend: { action: 'clicked send', description: 'Callback al hacer clic en enviar' },
    onButtonClickDelete: { action: 'clicked delete', description: 'Callback al hacer clic en eliminar' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// --- Historias ---
export const Default: Story = {
  args: {
    title: 'Título de prueba',
    buttonLabelSend: 'ENVIAR',
    buttonLabelDelete: 'ELIMINAR',
    note: 'Esta es una nota de ejemplo',
  },
};
