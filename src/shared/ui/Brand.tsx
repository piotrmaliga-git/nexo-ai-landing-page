import { LOGO_URL } from '../../utils/constants';
import { BrandMark } from './Brand.styles';

export function Brand() {
  return (
    <BrandMark>
      <img src={LOGO_URL} alt="" width="34" height="34" />
      <span>
        Nexo <span className="brand-ai">AI</span>
      </span>
    </BrandMark>
  );
}
