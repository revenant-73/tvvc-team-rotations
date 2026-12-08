const status = document.getElementById("publication");
try {
  const response = await fetch("https://tvvc-lineup-tracker.netlify.app/api/rotation-plans/15-black/published", { credentials: "omit" });
  if (response.status === 404) {
    status.textContent = "The 15 Black player view has not been published yet.";
  } else {
    if (!response.ok) throw Error();
    const plan = await response.json();
    if (plan.version !== 1 || !["outside1", "outside2", "none"].includes(plan.dsFor)) throw Error();
    window.publishedRotation = plan;
    await import("../rotation-viewer.js");
    status.hidden = true;
    document.getElementById("viewer").hidden = false;
  }
} catch {
  status.textContent = "The rotation plan could not be loaded. Try refreshing.";
}
