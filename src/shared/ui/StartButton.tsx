import { PrimaryButton } from '../../styles/shared';
import { INSTALL_URL } from '../../utils/constants';
import type { LabelProps } from '../../utils/interfaces';
import { Arrow } from './Arrow';

export function StartButton({ label }: LabelProps) {
  return (
    <PrimaryButton href={INSTALL_URL}>
      <span>{label}</span> <Arrow />
    </PrimaryButton>
  );
}
