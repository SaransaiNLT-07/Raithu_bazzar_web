import { Link } from 'react-router';
import { FarmerSays } from '../components/ui.jsx';
import Seo from '../seo/Seo.jsx';

export default function NotFound({ what = 'page' }) {
  return (
    <div className="wrap page narrow">
      <Seo title="Not found | Raithu Bazar" path="/404" noindex />
      <h1>We couldn’t find that {what}</h1>
      <FarmerSays pose="present">It may have moved or sold out for the season. Come, let me show you what we have today.</FarmerSays>
      <p className="actions"><Link className="btn" to="/products">Explore Our Products</Link></p>
    </div>
  );
}
