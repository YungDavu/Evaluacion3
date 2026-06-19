// Componente genérico de campo de formulario.
// Reutilizado en Login, Register, Recover, Perfil y GestionUsuarios
// para no repetir la estructura de label + input + mensaje de error.
function FormField({
  id,
  label,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  disabled = false,
  as = 'input',
  children,
  ...rest
}) {
  const Tag = as

  return (
    <div className="campo-grupo">
      <label htmlFor={id}>{label}</label>
      {as === 'select' ? (
        <select id={id} value={value} onChange={onChange} disabled={disabled} {...rest}>
          {children}
        </select>
      ) : (
        <Tag
          id={id}
          type={as === 'textarea' ? undefined : type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          {...rest}
        />
      )}
      <span className={`campo-error${error ? ' visible' : ''}`}>{error || ''}</span>
    </div>
  )
}

export default FormField
