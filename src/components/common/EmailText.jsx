/** Email address that may wrap before the "@" on narrow screens instead of overflowing. */
export default function EmailText({ email }) {
  const at = email.indexOf('@')
  if (at < 1) return email
  return (
    <>
      {email.slice(0, at)}
      <wbr />
      {email.slice(at)}
    </>
  )
}
