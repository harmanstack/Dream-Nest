import armchairImg from '../../assets/furniture/armchair.svg';
import bedImg from '../../assets/furniture/bed.svg';
import bedsideTableImg from '../../assets/furniture/bedside-table.svg';
import chairImg from '../../assets/furniture/chair.svg';
import coffeeTableImg from '../../assets/furniture/coffee-table.svg';
import diningTableImg from '../../assets/furniture/dining-table.svg';
import doorImg from '../../assets/furniture/door.svg';
import kitchenImg from '../../assets/furniture/kitchen.svg';
import lampImg from '../../assets/furniture/lamp.svg';
import plantImg from '../../assets/furniture/plant.svg';
import refrigeratorImg from '../../assets/furniture/refrigerator.svg';
import sofaImg from '../../assets/furniture/sofa.svg';
import tvUnitImg from '../../assets/furniture/tv-unit.svg';
import wardrobeImg from '../../assets/furniture/wardrobe.svg';
import windowImg from '../../assets/furniture/window.svg';

/** Maps studio element and template types to top-down furniture SVG assets. */
export const FURNITURE_IMAGES = {
  sofa: sofaImg,
  armchair: armchairImg,
  bed: bedImg,
  'bedside-table': bedsideTableImg,
  bedside_table: bedsideTableImg,
  table: coffeeTableImg,
  'coffee-table': coffeeTableImg,
  dining_table: diningTableImg,
  'dining-table': diningTableImg,
  chair: chairImg,
  wardrobe: wardrobeImg,
  tv: tvUnitImg,
  'tv-unit': tvUnitImg,
  plant: plantImg,
  lamp: lampImg,
  kitchen: kitchenImg,
  refrigerator: refrigeratorImg,
  door: doorImg,
  window: windowImg,
};

/** Returns the top-down furniture SVG URL for a given element type, or null. */
export function getFurnitureImage(type) {
  return FURNITURE_IMAGES[type] || null;
}
