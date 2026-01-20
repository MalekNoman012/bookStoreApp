import React from 'react'

function Card({ book }) {
  return (
    
    <>
    <div className="card mt-6 mb-4 ms-3 me-3 bg-base-100 p-3 w-92 shadow-xl my-2 hover:scale-105 duration-200  dark:bg-slate-900 dark:text-white dark:border-white border">
  <figure>
    <img
    src={book.image}
      alt="book" className='w-full h-64 ' />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
        {book.name}
      <div className="badge badge-secondary">{book.category}</div>
    </h2>
    <p>{book.title}</p>
    <div className="card-actions justify-between mt-2">
      <div className=" rounded-3xl border-[2px]  px-2 py-1">${book.price}</div>
      <div className=" rounded-full border-[2px]  px-2 py-1 hover:bg-pink-500 hover:text-white  ">By Now</div>
    </div>
  </div>
</div>
    </>
  )
}

export default Card