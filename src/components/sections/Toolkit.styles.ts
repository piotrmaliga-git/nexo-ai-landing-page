import { styled } from 'styled-components';

import { container } from '../../styles/shared';

export const ToolkitSection = styled.section`
  ${container}
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 100px;
  padding-block: 35px 140px;
  align-items: center;
  @media (max-width: 900px) {
    gap: 50px;
  }
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 35px;
    padding-block: 10px 90px;
  }
`;

export const ToolkitDescription = styled.p`
  max-width: 400px;
  color: var(--muted);
  font-size: 16px;
  line-height: 1.8;
  margin: 24px 0;
`;

export const ToolkitList = styled.div`
  border-top: 1px solid var(--border);
  & > div {
    padding: 22px 4px;
    border-bottom: 1px solid var(--border);
  }
  strong {
    display: block;
    font-size: 18px;
    margin-bottom: 8px;
  }
  p {
    color: var(--muted);
    font-size: 15px;
    line-height: 1.6;
    margin-bottom: 0;
  }
`;
