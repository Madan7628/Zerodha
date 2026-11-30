import React from 'react'
import { Tooltip, Grow } from '@mui/material'
import { useContext } from "react";

import BarChartIcon from '@mui/icons-material/BarChart';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import GeneralContext from "./GeneralContext";


const WatchListAction = ({ uid }) => {
    const { openBuyWindow } = useContext(GeneralContext);

    return (
        <span className='actions'>
            <span>
                <Tooltip title="Buy (B)" placement='top' arrow TransitionComponent={Grow}>
                    <button className='buy' onClick={() => openBuyWindow(uid)}>Buy</button>
                </Tooltip>
                <Tooltip title="Sell (S)" placement='top' arrow TransitionComponent={Grow}>
                    <button className='sell'>Sell</button>
                </Tooltip>
                <Tooltip title="Chart (C)" placement='top' arrow TransitionComponent={Grow}>
                    <button className='chart'><BarChartIcon className='icon' /></button>
                </Tooltip>
                <Tooltip title="More" placement='top' arrow TransitionComponent={Grow}>
                    <button className='chart'><MoreHorizIcon className='icon' /></button>
                </Tooltip>
            </span>
        </span>
    )
}

export default WatchListAction