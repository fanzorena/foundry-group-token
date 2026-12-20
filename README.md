# Group Token

A Foundry VTT module (v12–13, any system) that merges the characters' tokens on the map into a single exploration token, and splits it back into the original tokens.

The group token takes:

- **Light:** the farthest-reaching light among the members (e.g. a lantern over a torch).
- **Vision:** the best sight among the members (unlimited > darkvision > normal).
- **Ownership:** every player who owns a member can see through and move the group token.

## Installation

In Foundry: **Add-on Modules → Install Module**, paste the URL below into **Manifest URL** and click **Install**:

```
https://github.com/fanzorena/foundry-group-token/releases/latest/download/module.json
```

Then enable the module in your world (**Manage Modules**).

## Usage

Only the GM can group and split.

- **Group:** select two or more character tokens, right-click one of them and click the 👥 button on the Token HUD. A "Party" token replaces them at the first selected token's position.
- **Split:** right-click the group token and click the split button. The original tokens come back with their data and IDs, at the same positions relative to the group token.

You can also call it from the console or a macro:

```js
game.modules.get("group-token").api.group();           // groups the selected tokens
game.modules.get("group-token").api.ungroup(token);    // splits a group token
```

## Limitations

- The group keeps the light from the moment it was grouped; lighting a torch later only applies after splitting and grouping again.
- Deleting the group token (instead of splitting it) loses the member tokens.
- Split tokens may reappear behind walls.
- The group token's sheet is the first selected character's sheet.

## Releasing a version

1. Bump `version` in `module.json` (e.g. `1.0.1`), then commit and push.
2. On GitHub, create a release tagged `v1.0.1`.
3. The workflow attaches `module.json` and `module.zip` to the release, and Foundry will offer the update.

## Tests

```
node --test
```
