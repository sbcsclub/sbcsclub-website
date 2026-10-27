import "../styles/globals.css";
import type { AppType } from "next/app";

// The site is static content, so pages don't need the tRPC/React Query or Emotion
// providers that used to wrap the app. Removing them cut ~80 kB of JavaScript
// from every page. The example API route in src/server is untouched.
const App: AppType = ({ Component, pageProps }) => <Component {...pageProps} />;

export default App;
