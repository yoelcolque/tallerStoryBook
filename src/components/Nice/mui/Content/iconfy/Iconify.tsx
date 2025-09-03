import { Icon } from '@iconify/react';

interface IconFyProps {
    icon:string,
    size: number,
    color?:string,
}

export default function Iconify({icon,size = 24, color}: IconFyProps) {
  return (
    <Icon icon={icon} width={size} height={size} color={color}> </Icon>
  )
}
