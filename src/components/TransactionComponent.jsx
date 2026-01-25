import React from 'react'
import { useSelector } from 'react-redux'

export const TransactionComponent = () => {
  const state = useSelector((state)=>state)
  console.log(state.content.isLoading)
  console.log(state.content.data)
  return (
    <div>
        <h1>TRASACTION...</h1>
        {
          state.content.isLoading && <h1>Loading....</h1>
        }
    </div>
  )
}
