import { bestSight, brightestLight, mergeOwnership } from "./merge.mjs";

const ID = "group-token";
const membersOf = doc => doc.getFlag(ID, "members");

async function group(tokens = canvas.tokens.controlled) {
  if (!game.user.isGM) return ui.notifications.warn("Only the GM can group tokens.");
  const docs = tokens.map(t => t.document ?? t).filter(d => d.actor && !membersOf(d));
  if (docs.length < 2) return ui.notifications.warn("Select at least two character tokens to group.");

  const [lead] = docs;
  const members = docs.map(d => ({ ...d.toObject(), dx: d.x - lead.x, dy: d.y - lead.y }));
  const seer = bestSight(members);
  const data = {
    ...lead.toObject(),
    name: "Party",
    actorLink: false,
    light: brightestLight(members.map(m => m.light)),
    sight: seer.sight,
    detectionModes: seer.detectionModes,
    // Synthetic actor ownership lets every member's owner see through the group token
    delta: { ownership: mergeOwnership(docs.map(d => d.actor.ownership)) },
    flags: { [ID]: { members } }
  };
  delete data._id;

  // Create before deleting so a failure never loses the members
  const scene = lead.parent;
  const [created] = await scene.createEmbeddedDocuments("Token", [data]);
  await scene.deleteEmbeddedDocuments("Token", docs.map(d => d.id));
  return created;
}

async function ungroup(token) {
  const doc = token.document ?? token;
  const members = membersOf(doc);
  if (!game.user.isGM || !members) return;
  const data = members.map(({ dx, dy, ...m }) => ({ ...m, x: doc.x + dx, y: doc.y + dy, elevation: doc.elevation }));
  await doc.parent.createEmbeddedDocuments("Token", data, { keepId: true });
  await doc.delete();
}

Hooks.once("init", () => {
  game.modules.get(ID).api = { group, ungroup };
});

Hooks.on("renderTokenHUD", (hud, html) => {
  if (!game.user.isGM) return;
  // v12 passes jQuery; v13 passes a <form>, where html[0] would be its first field
  const root = html instanceof HTMLElement ? html : html[0];
  const doc = hud.object.document;
  const isGroup = !!membersOf(doc);
  if (!isGroup && canvas.tokens.controlled.length < 2) return;

  // v13 HUD controls are buttons; v12 styles them as divs
  const v13 = game.release.generation >= 13;
  const control = document.createElement(v13 ? "button" : "div");
  if (v13) control.type = "button";
  else control.setAttribute("role", "button");
  control.className = "control-icon";
  control.dataset.tooltip = control.ariaLabel = isGroup ? "Split group" : "Group selected tokens";
  control.innerHTML = `<i class="fas ${isGroup ? "fa-people-arrows" : "fa-users"}"></i>`;
  control.addEventListener("click", () => (isGroup ? ungroup(doc) : group()));
  root.querySelector(".col.left")?.append(control);
});
