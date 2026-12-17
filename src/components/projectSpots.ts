/**
 * The 3D model at the top of the page: the projects placed around one server.
 * `at` is the object's position and `label` the text's, in scene units from the center.
 */
export const WIDTH = 7;
export const HEIGHT = 7.5;

export const spots = [
  {
    line: "F",
    name: "FlowDesk",
    text: "Approvals 40% faster",
    href: "#flowdesk",
    at: [-2, 1.65],
    label: [-2, 2.5],
    side: "above",
    color: "#2f6fe0",
    light: "#86b4ff",
  },
  {
    line: "E",
    name: "EvitalRx",
    text: "Sign-up time cut 60%",
    href: "#evitalrx",
    at: [2, 1.65],
    label: [2, 2.5],
    side: "above",
    color: "#0d8ea1",
    light: "#63d0df",
  },
  {
    line: "M",
    name: "MediAssist",
    text: "AI answers with sources",
    href: "#mediassist",
    at: [-2, -1.65],
    label: [-2, -2.5],
    side: "below",
    color: "#6c59d6",
    light: "#b6a9ff",
  },
  {
    line: "S",
    name: "AI Support Desk",
    text: "Replies people approve",
    href: "#support-desk",
    at: [2, -1.65],
    label: [2, -2.5],
    side: "below",
    color: "#bf4f1e",
    light: "#ffa97f",
  },
] as const;

/** Height of unit `i` in the server stack, which has one unit per project. */
export const unitY = (i: number) => ((spots.length - 1) / 2 - i) * 0.42;
