import { keyframes, styled } from 'styled-components';

import { Button, container } from '../../styles/shared';

export const SecondaryButton = styled(Button)`
  border: 1px solid rgba(162, 171, 230, 0.25);
  gap: 10px;
  &:hover {
    border-color: var(--violet);
  }
  svg {
    width: 17px;
    height: 17px;
  }
`;

const signalPulse = keyframes`
  0%, 100% { opacity: .25; }
  50% { opacity: 1; }
`;

const markBreathe = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.08); }
`;

export const HeroSection = styled.section`
  ${container}
  min-height: 630px;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  align-items: center;
  gap: clamp(40px, 7vw, 100px);
  padding-block: 90px 110px;
  @media (max-width: 1240px) {
    grid-template-columns: 1fr;
    min-height: 0;
    gap: 55px;
    padding-block: 80px;
  }
  @media (max-width: 600px) {
    gap: 40px;
    padding-block: 65px 70px;
  }
`;

export const HeroCopy = styled.div`
  h1 {
    margin: 0 0 24px;
    font-size: clamp(52px, 5.5vw, 76px);
    line-height: 1.08;
    letter-spacing: -0.06em;
    font-weight: 700;
  }
  .hero-description {
    max-width: 540px;
    margin-bottom: 0;
    color: var(--muted);
    font-size: 18px;
    line-height: 1.75;
  }
  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 32px;
  }
  @media (max-width: 600px) {
    h1 {
      font-size: clamp(42px, 10.5vw, 60px);
    }
    .hero-description {
      font-size: 16px;
    }
  }
`;

export const HeroVisual = styled.div`
  position: relative;
  width: 475px;
  max-width: 100%;
  margin-inline: auto;
  height: 510px;
  display: grid;
  place-items: center;
  .visual-grid {
    position: absolute;
    inset: 0;
    opacity: 0.38;
    background-image: radial-gradient(#8b93c9 1px, transparent 1px);
    background-size: 23px 23px;
    mask-image: radial-gradient(ellipse, #000 20%, transparent 72%);
  }
  .orbit {
    position: absolute;
    border: 1px solid rgba(144, 145, 221, 0.15);
    border-radius: 50%;
  }
  .orbit-one {
    width: 360px;
    height: 360px;
  }
  .orbit-two {
    width: 475px;
    height: 475px;
    border-style: dashed;
    opacity: 0.6;
  }
  &::before {
    content: '';
    position: absolute;
    width: 320px;
    height: 320px;
    border-radius: 50%;
    background: #7466ed;
    filter: blur(95px);
    opacity: 0.19;
  }
  .center-mark {
    position: relative;
    z-index: 2;
    width: 166px;
    height: 166px;
    display: grid;
    place-items: center;
    border: 1px solid rgba(142, 149, 242, 0.38);
    border-radius: 38px;
    background: linear-gradient(145deg, #20264d, #10152f);
    box-shadow:
      0 24px 70px rgba(0, 0, 0, 0.35),
      0 0 60px rgba(116, 102, 237, 0.12);
    transform: rotate(45deg);
  }
  .center-mark-inner {
    width: 95px;
    height: 95px;
    transform: rotate(-45deg);
  }
  .center-mark img {
    width: 100%;
    height: 100%;
  }
  .flow-node {
    position: absolute;
    z-index: 3;
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 139px;
    padding: 12px;
    border: 1px solid rgba(154, 165, 229, 0.22);
    border-radius: 8px;
    background: rgba(22, 27, 57, 0.95);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.22);
  }
  .node-plan {
    top: 76px;
    left: 24px;
  }
  .node-code {
    top: 128px;
    right: 6px;
  }
  .node-review {
    bottom: 60px;
    right: 91px;
  }
  .node-icon {
    display: grid;
    place-items: center;
    flex: 0 0 36px;
    height: 36px;
    border-radius: 6px;
    background: rgba(139, 124, 255, 0.15);
    color: #aaa0ff;
    font-size: 19px;
  }
  .code-icon {
    color: var(--cyan);
    background: rgba(63, 216, 230, 0.1);
  }
  .flow-node small,
  .flow-node strong {
    display: block;
  }
  .flow-node small {
    color: #a9b0d8;
    font-size: 11px;
    letter-spacing: 0.05em;
    margin-bottom: 4px;
  }
  .flow-node strong {
    font-size: 13px;
    font-weight: 600;
  }
  .connection {
    position: absolute;
    z-index: 1;
    height: 1px;
    background: linear-gradient(90deg, transparent, #8b7cff, #3fd8e6);
    transform-origin: left center;
    opacity: 0.65;
  }
  .connection-left {
    width: 160px;
    left: 134px;
    top: 138px;
    transform: rotate(39deg);
  }
  .connection-right {
    width: 170px;
    left: 300px;
    top: 217px;
    transform: rotate(-19deg);
  }
  .connection-bottom {
    width: 150px;
    left: 285px;
    top: 290px;
    transform: rotate(52deg);
  }
  .visual-label {
    position: absolute;
    color: #9da8d5;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.1em;
  }
  .label-top {
    top: 25px;
    right: 25px;
    display: flex;
    gap: 9px;
    align-items: center;
  }
  .label-top span {
    width: 19px;
    height: 1px;
    background: #5cd7df;
  }
  .label-bottom {
    bottom: 10px;
    left: 25px;
    right: 25px;
    display: flex;
    align-items: center;
    gap: 9px;
  }
  .tiny-square {
    width: 6px;
    height: 6px;
    border: 1px solid #7c87bd;
  }
  .visual-index {
    margin-left: auto;
  }
  [data-theme='light'] & .visual-label {
    color: #59658b;
  }
  [data-theme='light'] & .flow-node {
    color: #f2f4ff;
  }
  @media (prefers-reduced-motion: no-preference) {
    .connection {
      animation: ${signalPulse} 4s ease-in-out infinite;
    }
    .connection-right {
      animation-delay: -1.3s;
    }
    .connection-bottom {
      animation-delay: -2.7s;
    }
    .center-mark img {
      animation: ${markBreathe} 4.5s ease-in-out infinite;
    }
  }
  @media (max-width: 600px) {
    width: min(390px, 100%);
    height: 390px;
    .orbit-one {
      width: min(300px, 100%);
      height: auto;
      aspect-ratio: 1;
    }
    .orbit-two {
      width: min(390px, 100%);
      height: auto;
      aspect-ratio: 1;
    }
    .center-mark {
      width: 138px;
      height: 138px;
    }
    .center-mark-inner {
      width: 78px;
      height: 78px;
    }
    .flow-node {
      min-width: 118px;
      padding: 8px;
    }
    .node-plan {
      left: 0;
      top: 20px;
    }
    .node-code {
      right: 0;
      top: 20px;
    }
    .node-review {
      left: 50%;
      right: auto;
      bottom: 30px;
      transform: translateX(-50%);
    }
    .label-top {
      top: 0;
      right: 0;
    }
    .label-bottom {
      bottom: -5px;
      left: 0;
      right: 0;
    }
    .connection-left {
      width: 110px;
      left: 60px;
      top: 70px;
      transform: rotate(49deg);
    }
    .connection-right {
      width: 110px;
      left: 50%;
      top: 155px;
      transform: rotate(-54deg);
    }
    .connection-bottom {
      width: 100px;
      left: 50%;
      top: 250px;
      transform: rotate(90deg);
    }
  }
`;
