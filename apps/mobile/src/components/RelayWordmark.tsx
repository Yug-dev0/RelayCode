import type { ColorValue } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";
import { withUniwind } from "uniwind";

const ThemedCircle = withUniwind(Circle);
const ThemedPath = withUniwind(Path);

export function RelayWordmark(props: {
  readonly height: number;
  readonly color?: ColorValue;
  readonly colorClassName?: string;
}) {
  return (
    <Svg
      accessibilityLabel="RelayCode"
      height={props.height}
      width={props.height}
      viewBox="0 0 24 24"
    >
      <ThemedCircle
        cx="6"
        cy="6"
        r="2.5"
        color={props.color}
        colorClassName={props.colorClassName}
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <ThemedCircle
        cx="18"
        cy="12"
        r="2.5"
        color={props.color}
        colorClassName={props.colorClassName}
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <ThemedCircle
        cx="6"
        cy="18"
        r="2.5"
        color={props.color}
        colorClassName={props.colorClassName}
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <ThemedPath
        d="M8.3 7.2L15.7 10.8M15.7 13.2L8.3 16.8"
        color={props.color}
        colorClassName={props.colorClassName}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </Svg>
  );
}
