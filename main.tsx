import "./app.css";
import { mount } from "@theruntime/sdk";
import { App } from "./App.tsx";
import { Card } from "./components/card";

const card = new URLSearchParams(window.location.search).has("card");
mount(card ? <Card /> : <App />, { route: "riemann-hypothesis" });
