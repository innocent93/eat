/* eslint-disable react/prop-types */
/* eslint-disable react/jsx-key */
/* eslint-disable no-unused-vars */
import React from 'react'
import './ExploreMenu.css'
import { menu_list } from '../../assets/assets'

const ExploreMenu = ({ category, setCategory }) => {
  
  return (
    <div className='explore-menu' id='explore-menu'>
          <h1>Explore Our menu</h1>
          <p className='explore-menu-text'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis assumenda expedita voluptates magnam, fuga tenetur laboriosam autem quaerat harum facere cum eaque tempore dolorem officia nulla nostrum perspiciatis. Nulla, id pariatur? Similique veniam, voluptatem dolorum impedit delectus reiciendis suscipit voluptate in ab, consequatur at iste quisquam ea a consectetur vero qui quam repellendus magnam, itaque nam facere? Necessitatibus assumenda repudiandae iusto et aspernatur, deleniti recusandae? Iste nostrum quaerat suscipit ea eveniet alias nisi distinctio saepe dolorem, nemo, at exercitationem explicabo amet!</p>
          <div className="explore-menu-list">
              {menu_list.map((item,index) => {
                  return (
                      <div onClick={()=>setCategory(prev=>prev===item.menu_name?"All":item.menu_name)} key={ index} className="explore-menu-list-item">
                          <img className={category===item.menu_name?"active":""} src={item.menu_image} alt="" />
                          <p>{ item.menu_name}</p>
                      </div>
                  )
              })}
      </div>
      <hr/>
    </div>
  )
}

export default ExploreMenu
