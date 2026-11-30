export default function Container({ as: Tag = 'div', className = '', children, ...props }) {
  return (
    <Tag className={`container-site ${className}`} {...props}>
      {children}
    </Tag>
  )
}
