import type {ElementRef, ForwardRefExoticComponent, RefAttributes} from 'react';
import type {View} from 'react-native';
import type {Props as AndroidProps} from '../dist/js/CheckBox.android';
import type {Props as IOSProps} from '../dist/js/CheckBox.ios';
import type {Props as WindowsProps} from '../dist/js/CheckBox.windows';

export type CheckBoxProps = AndroidProps & IOSProps & WindowsProps;

/** Instance type exposed through `ref` (a host view instance). */
type CheckBox = ElementRef<typeof View>;

declare const CheckBox: ForwardRefExoticComponent<
  CheckBoxProps & RefAttributes<CheckBox>
>;

export default CheckBox;
