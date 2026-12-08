const id = new URLSearchParams(location.search).get("id") || "15-black";
const starterTeams = new Set(["16-teal", "18-coral"]);
const status = document.getElementById("publication");
try {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) throw Error();
  document.getElementById("team-name").textContent = "TVVC / " + id.replaceAll("-", " ").toUpperCase();
  const response = await fetch("https://tvvc-lineup-tracker.netlify.app/api/rotation-plans/" + id + "/published", { credentials: "omit" });
  const useStarter = response.status === 404 && starterTeams.has(id);
  if (response.status === 404 && !useStarter) {
    status.textContent = "The team player view has not been published yet.";
  } else {
    if (!response.ok && !useStarter) throw Error();
    const plan = useStarter ? { version: 1, system: "6-2", dsFor: "none" } : await response.json();
    if (plan.version !== 1 || !(plan.system === undefined || ["5-1", "4-2", "6-2"].includes(plan.system)) || !["outside1", "outside2", "none"].includes(plan.dsFor)) throw Error();
    if (starterTeams.has(id)) {
      document.title = "TVVC " + id.replaceAll("-", " ").toUpperCase() + " · Animated rotations";
      const [formationHint, , setOption] = document.querySelectorAll("#viewer .hint");
      formationHint.textContent = (useStarter ? "This 6–2 preview shows positions by role until your coach publishes a plan. " : "") +
        "Watch the passers move into serve receive, then release into offense after serve contact.";
      setOption.hidden = true;
    }
    window.publishedRotation = plan;
    await import("../rotation-viewer.js");
    status.hidden = true;
    document.getElementById("viewer").hidden = false;
  }
} catch {
  status.textContent = "The rotation plan could not be loaded. Try refreshing.";
}
