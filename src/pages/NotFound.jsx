import { PillLink } from '../components/ui.jsx';
import Seo from '../seo/Seo.jsx';

export default function NotFound({ what = 'page' }) {
  return (
    <div className="wrap page not-found">
      <Seo title="Not found | Raithu Bazar" path="/404" noindex />
      <h1>We couldn’t find that {what}</h1>
      <p className="lead">It may have moved. Have a look at what our farmers are growing instead.</p>
      <PillLink to="/products">See our products</PillLink>
    </div>
  );
}
