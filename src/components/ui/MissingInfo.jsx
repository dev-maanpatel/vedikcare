// Marks where real business information still has to be added (see pendingInfo in
// data/product.js). Only visible while developing — shoppers never see a placeholder.
export default function MissingInfo({ what, where = 'pendingInfo in src/data/product.js' }) {
  if (!import.meta.env.DEV) return null
  return (
    <p className="missing-info" role="note">
      <strong>Missing info</strong> {what} — add it in <code>{where}</code>. This note is hidden on the live site.
    </p>
  )
}
