/**
 * @file index.js
 * @description Линейный скрипт расчёта итоговой стоимости заказа со скидкой и доставкой.
 * @author Великий Владимир Павлович, группа 53-03
 * @date 26.11.2026
 */

const userName = 'Алексей';
const itemsCount = 4;
const pricePerItem = 1250;
const hasVipStatus = true;

let total = itemsCount * pricePerItem;
if (hasVipStatus === true) {
  total = total - total * 0.15;
  console.log('Применена VIP-скидка для пользователя: ' + userName);
} else {
  console.log('Обычный заказ для: ' + userName);
}

const receiptMessage =
  'Итоговая сумма заказа для клиента ' +
  userName +
  ' с учётом всех условий составила ' +
  total +
  ' руб.';
console.log(receiptMessage);
