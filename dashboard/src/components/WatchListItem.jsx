import React, { useState } from 'react'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import WatchListAction from './WatchListAction';


const WatchListItem = (props) => {
   const [showWachlist, setShowWachlist] = useState(false)

   const handleMouseEnter=(e)=>{
    setShowWachlist(true)
   }
   const handleMouseExit=(e)=>{
    setShowWachlist(false)
   }

  return (
    <li onMouseEnter={()=>{handleMouseEnter}} onMouseLeave={()=>{handleMouseExit}}>
        <div className='item'>
            <p className={props.stock.isDown?"down":"up"}>{props.stock.name}</p>
            <div className='itemInfo'>
                <span className='percent'>{props.stock.percent}</span>
                {props.stock.isDown ? (<KeyboardArrowDownIcon className='down'/>) : (<KeyboardArrowUpIcon className='up'/>)}
                <span className={props.stock.isDown ? "down":"up"}>{props.stock.price}</span>
            </div>
        </div>
        {setShowWachlist&& <WatchListAction uid={props.stock.name}/>}
    </li>
  )
}

export default WatchListItem