export function formatGenitive(name: string) {
    return name.endsWith("s") || name.endsWith("S") ? `${name}‘` : `${name}s`;
}