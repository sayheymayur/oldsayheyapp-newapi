import * as React from 'react';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';
const BackgroundBlue = props => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={412}
    height={892}
    fill="none"
    {...props}>
    <Path fill="#fff" d="M0 0h412v892H0z" />
    <Path fill="url(#a)" d="M0 0h412v446H0z" />
    <Defs>
      <LinearGradient
        id="a"
        x1={206}
        x2={206}
        y1={0}
        y2={446}
        gradientUnits="userSpaceOnUse">
        <Stop stopColor="#E6F7FC" />
        <Stop offset={1} stopColor="#E6F7FC" stopOpacity={0} />
      </LinearGradient>
    </Defs>
  </Svg>
);
export default BackgroundBlue;
