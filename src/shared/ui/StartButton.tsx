import { PrimaryButton } from '../../styles/shared';
import { INSTALL_URL } from '../constants';
import type { LabelProps } from '../types';

export function StartButton({ label }: LabelProps) {
  return (
    <PrimaryButton href={INSTALL_URL}>
      <span>{label}</span>
    </PrimaryButton>
  );
}
