/**
 * The running order. One day, from 7:00 to 24:00, in seven acts and an interval.
 * `fun` is the natak name and `plain` is what the "Plain English" switch shows.
 */
export const acts = [
  { id: "origin", time: "7:00", act: "Act 1", fun: "The origin story", plain: "About" },
  { id: "plot", time: "9:00", act: "Act 2", fun: "The plot so far", plain: "Experience" },
  { id: "props", time: "10:00", act: "Act 3", fun: "Props table", plain: "Skills" },
  { id: "wish", time: "11:11", act: "मध्यंतर", fun: "Make a wish", plain: "Interval" },
  { id: "ovation", time: "16:12", act: "Act 4", fun: "Standing ovation", plain: "Achievements" },
  { id: "yap", time: "19:00", act: "Act 5", fun: "My monologues", plain: "Talks and community" },
  { id: "case", time: "22:00", act: "Act 6", fun: "The unsolved case", plain: "Projects" },
  { id: "backstage", time: "24:00", act: "Act 7", fun: "Meet me backstage", plain: "Contact" },
] as const;

export type ActId = (typeof acts)[number]["id"];
