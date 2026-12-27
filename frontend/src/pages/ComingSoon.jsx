import { Link } from 'react-router'

export default function ComingSoon({ title, message = 'This screen arrives with the authentication module.' }) {
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-3 text-ink/70">{message}</p>
      <Link to="/" className="mt-6 inline-block font-medium text-brand underline">Back to home</Link>
    </div>
  )
}
