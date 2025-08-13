import React from 'react'
import Container from './Container'

const Product = async() => {
  const data = await fetch('https://dummyjson.com/products')
  const products = await data.json()
  console.log(products.products)
  return (
    <div>
      <Container>
        <div>
          <h1>Product List</h1>
        </div>
        {
          products.products.map((product)=>(
            <div>
              <h1>{product.title}</h1>
            </div>
          ))
        }
      </Container>
    </div>
  )
}

export default Product
