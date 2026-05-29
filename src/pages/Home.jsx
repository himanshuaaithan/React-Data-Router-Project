import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useOutletContext } from 'react-router'


const Home = () => {

  const {cart , setCart} = useOutletContext()
  // use states
  const [items, setItems] = useState([])
  const [pages, setPages] = useState(1)
  const [pageCount, setPageCount] = useState([1])
  const [loading, setLoading] = useState(true)



  // product data 
  const ProductData = async () => {
    setLoading(true)

    const Data = await axios.get('https://dummyjson.com/products', {
      params: {
        limit: 12,
        skip: (pages - 1) * 12
      }
    })

    setItems(Data.data.products)
    setLoading(false)
  }


  // data loding when page refarsh 
  useEffect(() => {
    ProductData()
  }, [])

  // data loading when next page ui load 
  useEffect(() => {
    ProductData();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    })

  }, [pages]);


  useEffect(() => {
  console.log(cart)
}, [cart])




  return (
    <>
      {
        loading ? <h1 className='text-black absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-sans uppercase font-extrabold '>Data loading....</h1> :

          // prodect section 
          <div className='min-h-screen pt-22  flex justify-between flex-wrap flex-col gap-3'>
            <div className='h-full  flex flex-wrap gap-5 justify-center ' >{items.map((item) => {
              return <div key={item.id} className='w-70  bg-zinc-100 rounded-xl mt-1 overflow-hidden flex flex-col '>
                <img className='w-full h-60 object-cover bg-zinc-300 ' src={item.thumbnail} alt="" />

                <div className='flex flex-col justify-between p-2'>
                  <p>{item.title}</p>
                  <p className='text-xs font-light font-sans '>{item.description}</p>
                  <div className='flex font-sans font-extrabold text-green-400'> <p>{item.price}$</p></div>
                  <button className='w-full bg-[#EE4E2E] active:scale-95 py-1 text-white rounded-2xl cursor-pointer' onClick={
                    () => { setCart((prev)=>[...prev , {
                      id:item.id,
                      title:item.title,
                      desc:item.description,
                      price:item.price,
                      thumbnail:item.thumbnail
                      }]) }}>Add to cart <span><i className="ri-shopping-bag-fill"></i></span> </button>
                </div>

              </div>
            })}</div>

            {/* page dot's */}
            <div className='flex flex-col gap-4 w-full justify-center items-center mb-10 mt-10'>
              <div className='flex gap-1 '>
                {pageCount.map((item, idx) => {
                  return <h1 className='text-3xl' key={idx}>.</h1>
                })}
              </div>

              {/* page change button  */}
              <div className='flex gap-5'> <button className=' cursor-pointer border rounded px-1 active:scale-95' onClick={() => {
                if (pages > 1) {
                  setPages((prev) => prev - 1), setPageCount((prev) => {
                    prev.pop()
                    return [...prev]
                  })
                }
              }}><span><i className="ri-arrow-left-s-line"></i></span></button>

                <button className=' cursor-pointer border rounded px-1  active:scale-95' onClick={() => { setPages((prev) => prev + 1), setPageCount((prev) => [...prev, pages]) }}><span><i className="ri-arrow-right-s-line"></i></span></button></div>
            </div>
          </div>
      }
    </>
  )
}

export default Home