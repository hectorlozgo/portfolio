import { Icon } from '@iconify/react'
import type { IconProps } from '@iconify/react'

type IconWithoutName = Omit<IconProps, 'icon'>

export const Sun = (props: IconWithoutName) => (
  <Icon icon="line-md:sunny-filled-loop-to-moon-filled-loop-transition" width={20} {...props} />
)

export const Moon = (props: IconWithoutName) => (
  <Icon icon="line-md:moon-filled-alt-to-sunny-filled-loop-transition" width={20} {...props} />
)

export const Linkedin = (props: IconWithoutName) => (
  <Icon icon="line-md:linkedin" width={24} {...props} />
)

export const Github = (props: IconWithoutName) => <Icon icon="bi:github" width={24} {...props} />

export const Mail = (props: IconWithoutName) => <Icon icon="line-md:email" width={24} {...props} />

export const Close = (props: IconWithoutName) => <Icon icon="line-md:close" width={20} {...props} />

export const Menu = (props: IconWithoutName) => (
  <Icon icon="line-md:close-to-menu-alt-transition" width={20} {...props} />
)

export const Code = (props: IconWithoutName) => (
  <Icon icon="lucide:code-xml" width={20} {...props} />
)

export const Briefcase = (props: IconWithoutName) => (
  <Icon icon="line-md:briefcase-check-twotone" width={24} {...props} />
)

export const Map = (props: IconWithoutName) => (
  <Icon icon="line-md:map-marker-alt-twotone" width={24} {...props} />
)

export const Download = (props: IconWithoutName) => (
  <Icon icon="line-md:download-twotone" width={24} {...props} />
)

export const ExternalLink = (props: IconWithoutName) => (
  <Icon icon="lucide:external-link" width={20} {...props} />
)

export const ArrowLeft = (props: IconWithoutName) => (
  <Icon icon="lucide:chevron-left" width={24} {...props} />
)

export const ArrowRight = (props: IconWithoutName) => (
  <Icon icon="lucide:chevron-right" width={24} {...props} />
)

export const ArrowDown = (props: IconWithoutName) => (
  <Icon icon="lucide:chevron-down" width={24} {...props} />
)
