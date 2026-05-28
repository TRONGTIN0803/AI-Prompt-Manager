const variablePattern = /\{\{\s*([a-zA-Z0-9_.-]+)\s*\}\}/g;

export function extractPromptVariables(content: string) {
  const variables = new Set<string>();

  for (const match of content.matchAll(variablePattern)) {
    const name = match[1]?.trim();
    if (name) variables.add(name);
  }

  return [...variables];
}

export function fillPromptTemplate(
  content: string,
  values: Record<string, string>,
) {
  return content.replace(variablePattern, (match, name: string) => {
    const value = values[name];
    return value?.trim() ? value : match;
  });
}

export function countMissingVariables(
  variables: string[],
  values: Record<string, string>,
) {
  return variables.filter((variable) => !values[variable]?.trim()).length;
}
