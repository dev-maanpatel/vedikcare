import PageHero from '../components/ui/PageHero'
import Link from '../router/Link'
import { paths } from '../router/paths'

export default function NotFoundPage() {
  return (
    <PageHero eyebrow="404" title="This page doesn’t exist." text="The link may be old or mistyped." crumb="Not found">
      <div className="page-hero__actions">
        <Link className="button button--gold" to={paths.home}>
          Go to home
        </Link>
        <Link className="button button--light" to={paths.product}>
          Shop Sachets
        </Link>
      </div>
    </PageHero>
  )
}
