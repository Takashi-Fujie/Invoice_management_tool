export function amountText(raw, editing) {
  return !editing && /^-?[0-9]+$/.test(raw)
    ? Number(raw).toLocaleString("ja-JP")
    : raw;
}

export function groupedYenDigits(text) {
  const match = /^[0-9]{1,3}(?:,[0-9]{3})+$/.exec(text);
  return match?.[0] === text ? text.replaceAll(",", "") : null;
}
