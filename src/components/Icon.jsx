// Ionicons, the same icon set as the mobile app.
import arrow from '../icons/arrow-forward.svg?raw';
import back from '../icons/arrow-back.svg?raw';
import chevron from '../icons/chevron-forward.svg?raw';
import close from '../icons/close.svg?raw';
import cube from '../icons/cube-outline.svg?raw';
import home from '../icons/home-outline.svg?raw';
import leaf from '../icons/leaf-outline.svg?raw';
import location from '../icons/location-outline.svg?raw';
import map from '../icons/git-commit-outline.svg?raw';
import pause from '../icons/pause.svg?raw';
import people from '../icons/people-outline.svg?raw';
import play from '../icons/play.svg?raw';
import search from '../icons/search.svg?raw';
import settings from '../icons/settings-outline.svg?raw';
import shield from '../icons/shield-checkmark-outline.svg?raw';
import storefront from '../icons/storefront-outline.svg?raw';
import sunny from '../icons/sunny-outline.svg?raw';

const icons = { arrow, back, chevron, close, cube, home, leaf, location, map, pause, people, play, search, settings, shield, storefront, sunny };

export default function Icon({ name }) {
  return <span className="icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: icons[name] }} />;
}
