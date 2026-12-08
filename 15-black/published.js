const id = new URLSearchParams(location.search).get("id") || "15-black";
const status = document.getElementById("publication");
try {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) throw Error();
  document.getElementById("team-name").textContent = "TVVC / " + id.replaceAll("-", " ").toUpperCase();
  const response = await fetch("https://tvvc-lineup-tracker.netlify.app/api/rotation-plans/" + id + "/published", { credentials: "omit" });
  if (response.status === 404) {
    status.textContent = "The team player view has not been published yet.";
  } else {
    if (!response.ok) throw Error();
    const plan = await response.json();
    if (plan.version !== 1 || !(plan.system === undefined || ["5-1", "4-2", "6-2"].includes(plan.system)) || !(plan.system === undefined || ["5-1", "4-2", "6-2"].includes(plan.system)) || !["outside1", "outside2", "none"].includes(plan.dsFor)) throw Error();
    window.publishedRotation = plan;
    await import("../rotation-viewer.js");
    status.hidden = true;
    document.getElementById("viewer").hidden = false;
  }
} catch {
  status.textContent = "The rotation plan could not be loaded. Try refreshing.";
}
