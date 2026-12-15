import { readFile } from 'node:fs/promises';

export function selectGroups(groups, requestedIds, completedIds = []) {
  if (!Array.isArray(groups) || !groups.length) throw new Error('The story must define groups with IDs.');
  if (!Array.isArray(requestedIds) || !requestedIds.length) throw new Error('Request at least one group ID.');
  if (!Array.isArray(completedIds)) throw new Error('Completed IDs must be an array.');
  const byId = new Map();
  for (const group of groups) {
    if (typeof group?.id !== 'string' || !group.id.trim()) throw new Error('Every group needs a nonempty ID.');
    if (byId.has(group.id)) throw new Error(`Duplicate story group: ${group.id}`);
    if (group.dependsOn !== undefined && !Array.isArray(group.dependsOn)) throw new Error(`Invalid dependencies: ${group.id}`);
    byId.set(group.id, group);
  }
  if (new Set(requestedIds).size !== requestedIds.length) throw new Error('Duplicate requested group IDs.');
  for (const id of [...requestedIds, ...completedIds]) {
    if (!byId.has(id)) throw new Error(`Unknown group ID: ${id}`);
  }
  for (const group of groups) {
    for (const dependency of group.dependsOn ?? []) {
      if (!byId.has(dependency)) throw new Error(`Unknown dependency ${dependency} for ${group.id}`);
    }
  }
  const selected = new Set(requestedIds);
  const completed = new Set(completedIds);
  const visiting = new Set();
  const visited = new Set();
  const ordered = [];
  function visit(id) {
    if (visited.has(id)) return;
    if (visiting.has(id)) throw new Error(`Cyclic group dependencies: ${id}`);
    visiting.add(id);
    const group = byId.get(id);
    for (const dependency of group.dependsOn ?? []) {
      if (selected.has(dependency)) visit(dependency);
      else if (!completed.has(dependency)) throw new Error(`Group ${id} requires unselected group ${dependency}`);
    }
    visiting.delete(id);
    visited.add(id);
    ordered.push(group);
  }
  for (const id of requestedIds) visit(id);
  return ordered;
}

if (import.meta.main) {
  try {
    const [path, ...ids] = process.argv.slice(2);
    if (!path) throw new Error('Usage: node select-groups.mjs <story-groups.json> <ID> [ID ...]');
    const story = JSON.parse(await readFile(path, 'utf8'));
    console.log(JSON.stringify(selectGroups(story.groups, ids, story.completedIds), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}