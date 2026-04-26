
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchRandomQuote } from '../features/quoteSlice';

export default function Quote() {
const dispatch = useDispatch()
const { quote, author, status, error } = useSelector((state) => state.quote);
useEffect(()=>{
    dispatch(fetchRandomQuote())
}, [dispatch])
  return (
    <div>
      <h2>Random Quote Generator</h2>
      <p>"{quote}"</p>
      <h3>- {author}</h3>
      <button onClick={()=>dispatch(fetchRandomQuote())}>New Quote</button>
    </div>
  )
}
