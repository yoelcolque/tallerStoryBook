import type { Meta, StoryObj } from '@storybook/react-vite'
import { BuggyShowcase } from './BuggyShowcase1'

const meta: Meta<typeof BuggyShowcase> = {
  title: 'Showcase/BuggyShowcase',
  component: BuggyShowcase,
  tags: ['autodocs'],
  parameters: {
    docs: {
      toc: {
        disable: false,
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>


export const Pr: Story = {}
