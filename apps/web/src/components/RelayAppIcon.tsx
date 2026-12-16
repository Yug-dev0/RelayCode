// The production icon, as GitHub shows the RelayCode app, whatever this build's channel.
import appIconUrl from "../../../../assets/prod/relay-black-web-apple-touch-180.png";

export function RelayAppIcon(props: { readonly className?: string }) {
  return <img src={appIconUrl} alt="" className={props.className} />;
}
