function hexify(number: number): string {
    return ((number < 16 ? '0' : '') + number.toString(16));
}

export function generateUID(): string {
    if ('randomUUID' in crypto) {
        const uuid = crypto.randomUUID();
        return uuid.substring(0, 8) + uuid.substring(9, 13) + uuid.substring(14, 18) + uuid.substring(19, 23) + uuid.substring(24);
    }

    const buffer = new Uint8Array(16); (crypto as Crypto).getRandomValues(buffer); return Array.from(buffer).map(hexify).join('');
}
