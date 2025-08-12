import React from 'react'
import { CategoryData } from './CategoryData'

function Category() {
    return (
        <div>
            <div className='container' >
                <div className="row align-items-start">
                    {CategoryData.map((data, index) => (
                        <div className="col-lg-2 col-md-3 col-6 my-5 text-center" key={index}>
                            <img src={data.image}/>
                            <h6 className='mt-3'>{data.title}</h6>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Category
