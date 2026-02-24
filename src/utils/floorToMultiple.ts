/**
 * Округляет число вниз до ближайшего числа, кратного множителю.
 * @param {Number} value Число, которое нужно округлить.
 * @param {Number} multiple Множитель для округления.
 * @returns {Number} Возвращает максимальное значение от value, которое делится на multiple без
 * остатка.
 *
 * @example
 * // Примеры для множителя 10
 * floorToMultiple(3, 10); //=> 0 (число меньше множителя)
 * floorToMultiple(10, 10); //=> 10 (кратно множителю)
 * floorToMultiple(15, 10); //=> 10 (не кратно множителю)
 * floorToMultiple(20, 10); //=> 20 (кратно множителю)
 * floorToMultiple(123, 10); //=> 120
 * floorToMultiple(2024, 10); //=> 2020
 *
 * // Примеры для множителя 3
 * floorToMultiple(2, 3); //=> 0
 * floorToMultiple(3, 3); //=> 3
 * floorToMultiple(4, 3); //=> 3
 * floorToMultiple(10, 3); //=> 9
 *
 * // Примеры для множителя 4
 * floorToMultiple(1, 4); //=> 0
 * floorToMultiple(4, 4); //=> 4
 * floorToMultiple(7, 4); //=> 4
 * floorToMultiple(8, 4); //=> 8
 * floorToMultiple(29, 4); //=> 28
 */
const floorToMultiple = (value: number, multiple: number) => {
  return multiple === 0 ? value : Math.floor(value / multiple) * multiple;
};

export default floorToMultiple;
