import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { APITester } from "./APITester";
import "./index.css";

import logo from "./logo.svg";
import reactLogo from "./react.svg";

export function App() {
  return (
    <div className="container mx-auto p-8 text-center relative z-10">
      <div className="flex justify-center items-center gap-8 mb-8">
        <img
          src={logo}
          alt="ResearchCode Logo"
          className="h-36 p-6 transition-all duration-300 scale-120"
        />
      </div>
      <Card>
        <CardHeader className="gap-4">
          <h1 className="text-3xl leading-none font-bold">Open Source Agentic AI for all.</h1>
          <CardDescription>
            Learn how ResearchCode is lowering technical barriers to agentic AI
          </CardDescription>
        </CardHeader>
        <CardContent>
        </CardContent>
      </Card>
      <footer className="site-credit"><a className="gabe-credit" href="https://gabecodez.dev/"><img src="/gabecodez.png" width="24" height="24" alt="" />Made by @gabecodez</a></footer>
    </div>
  );
}

export default App;
