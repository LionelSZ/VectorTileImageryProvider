export function tile2lng(x: number, z: number) {
  return x / Math.pow(2, z) * 360 - 180;
}
export function tile2lat(y: number, z: number) {
  return Math.atan(Math.sinh(Math.PI * (1 - 2 * y / Math.pow(2, z)))) * 180 / Math.PI;
}