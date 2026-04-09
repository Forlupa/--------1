// Функция для нахождения суммы отрицательных элементов между максимальным и минимальным
function sumNegativeBetweenMaxMin(arr) {
    if (arr.length < 2) {
        return 0; // Если массив слишком мал, нет элементов между
    }

    let maxIndex = 0;
    let minIndex = 0;

    // Находим индексы максимального и минимального элементов
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > arr[maxIndex]) {
            maxIndex = i;
        }
        if (arr[i] < arr[minIndex]) {
            minIndex = i;
        }
    }

    // Определяем границы диапазона
    const start = Math.min(maxIndex, minIndex) + 1;
    const end = Math.max(maxIndex, minIndex) - 1;

    let sum = 0;
    // Суммируем отрицательные элементы в диапазоне
    for (let i = start; i <= end; i++) {
        if (arr[i] < 0) {
            sum += arr[i];
        }
    }

    return sum;
}

// Пример использования
const A = [-1, 5, -3, 2, -4, 1, -2]; // Пример массива
const result = sumNegativeBetweenMaxMin(A);
console.log("Сумма отрицательных элементов между максимальным и минимальным:", result);



