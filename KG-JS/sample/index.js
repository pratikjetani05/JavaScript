let cartQuantity = 0

document.querySelector('#cart-sum').innerHTML = `Your Bag has ${cartQuantity} items`

document.querySelector('#btn').addEventListener('click', () => {
    cartQuantity += 1
    document.querySelector('#cart-sum').innerHTML = `Your Bag has ${cartQuantity} items`
})

document.querySelector('#btn2').addEventListener('click', () => {
    cartQuantity -= 1
    document.querySelector('#cart-sum').innerHTML = `Your Bag has ${cartQuantity} items`
})

document.querySelector('#btn3').addEventListener('click', () => {
    cartQuantity += 2
    document.querySelector('#cart-sum').innerHTML = `Your Bag has ${cartQuantity} items`
})

// eval convert string to number
console.log(eval('2 + 2'));