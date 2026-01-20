import React from 'react'
import list from '../data/list.json'
import Card from '../Components/Card'
import { Link } from 'react-router-dom'
function Book() {
  return (
    console.log(list),
    <>
        <div className='max-w-screen-2xl container mx-auto md:px-20 px-4 '>
            <div className="pt-28 items-center justify-center text-center">
                <h1 className="text-2xl  md:text-4xl">
                    We're delighted to have you{" "}
                    <span className="text-pink-500"> Here! :)</span>
                </h1>
                <p className="mt-12">
                    Lorem ipsum dolor sit, amet consectetur adipisicing elit. Porro,
                    assumenda? Repellendus, iste corrupti? Tempore laudantium
                    repellendus accusamus accusantium sed architecto odio, nisi expedita
                    quas quidem nesciunt debitis dolore non aspernatur praesentium
                    assumenda sint quibusdam, perspiciatis, explicabo sequi fugiat amet
                    animi eos aut. Nobis quisquam reiciendis sunt quis sed magnam
                    consequatur!
                </p>
                <Link to='/'>
                <button className='mt-6 px-4 py-2 bg-pink-500 text-white hover:bg-pink-700 rounded-md duration-300'>Home</button></Link>
            </div>
                <div className='mt-12 grid lg:grid-cols-3 md:grid-cols-3 gap-6 sm:grid-cols-2 grid-cols-1 mb-3'>
                    {
                        list.map((book) => (
                            <Card key={book.id} book={book} />
                        ))
                    }
            </div>
        </div>
    </>
  )
}

export default Book