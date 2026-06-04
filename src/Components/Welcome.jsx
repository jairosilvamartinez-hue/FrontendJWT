export default function Welcome({ userName }) {
  // Si userName es un objeto, extrae el email
  const displayName = typeof userName === 'object' ? userName.email : userName
  
  return (
    <div>
      <h1>Bievenido a la aplicacion React {displayName}</h1>
    </div>
  )
}