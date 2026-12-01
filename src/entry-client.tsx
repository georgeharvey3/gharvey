import { hydrateRoot } from "react-dom/client";
import { Listing } from "./Listing";
import { projects } from "./projects";
import "./styles.css";

hydrateRoot(document.getElementById("root")!, <Listing projects={projects} />);
