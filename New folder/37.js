// Write a JS code to find product of two arrays

function findProduct(arr1,arr2){
    let product = []
    for (let i=0 ; i<arr1.length; i++){
        product.push(arr1[i] * arr2[i]);
    }
    return product;
}

    let arr1 = [1,2,3,4]
    let arr2 = [2,3,4,5]
    
    console.log(findProduct(arr1,arr2));

