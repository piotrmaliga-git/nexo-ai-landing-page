import { styled } from 'styled-components';

import { BrandMark } from '../../shared/ui/Brand.styles';
import { container } from '../../styles/shared';

export const FooterLayout = styled.footer`
  ${container}
  min-height: 100px;
  display: flex;
  align-items: center;
  gap: 30px;
  border-top: 1px solid var(--border);
  ${BrandMark} {
    font-size: 17px;
  }
  a {
    transition: color 0.2s ease;
  }
  a:hover {
    color: var(--cyan);
  }
  p {
    color: #7e88b4;
    font-size: 14px;
    margin: 0;
  }
  & > a:last-child {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-left: auto;
    color: #9da7ce;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.03em;
  }
  [data-theme='light'] & p,
  [data-theme='light'] & > a:last-child {
    color: #59658b;
  }
  @media (max-width: 600px) {
    flex-wrap: wrap;
    gap: 15px;
    padding-block: 24px;
    p {
      order: 3;
      width: 100%;
    }
  }
`;
