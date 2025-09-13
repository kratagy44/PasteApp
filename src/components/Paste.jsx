import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPastes } from '../redux/pasteSlice';
import toast from 'react-hot-toast';
import { NavLink } from 'react-router-dom'
import editIcon from '../assets/edit-button.png'
import viewIcon from '../assets/5618439.png'
import deleteIcon from '../assets/delete.png'
import copyIcon from '../assets/copy.png'
import shareIcon from '../assets/2550207.png'
import calenderIcon from '../assets/calender.png'




const Paste = () => {

    const pastes = useSelector((state) => state.paste.pastes);
    const [searchTrem,setSearchTrem] = useState('')
    const dispatch = useDispatch();

    const filtereData = pastes.filter(
        (paste) => paste.title.toLowerCase().includes(searchTrem.toLowerCase())
    )

    function handleDelete(pasteId){
        dispatch(removeFromPastes(pasteId));
    }

    function formatDate(dateString){
        return new Date(dateString).toLocaleString('en-In',{
            day: '2-digit',
            month: 'long',
            year: 'numeric',
        })
    }

    return (
        <div>
            <input 
                className='input-paste'
                type='search'
                placeholder='search here'
                value={searchTrem}
                onChange={(e) => setSearchTrem(e.target.value)}
            />

            <div className='card'>
                <h1 className='h'>All Pastes</h1>
                <div className='card-paste'>
                
                {
                    filtereData.length > 0 && 
                    filtereData.map(
                        (paste) => {
                            return(
                                    <div className='card-paste-o' key={paste?._id}>
                                        <div className='paste-left'>
                                            <div className='paste-left-div'>
                                                {paste.title}
                                            </div>
                                            <p className='paste-left-para'>
                                                {paste.content}
                                            </p>
                                        </div>
                                
                                        <div className='div-right'>
                                            <div className='card-btn'>
                                                {/* edit */}
                                                <button className='cardBtn'>
                                                    <NavLink to={`/?pasteId=${paste?._id}`}>
                                                        <img src={editIcon} className='image-btn' alt='Edit' />
                                                    </NavLink>
                                                </button>
                                                {/* view */}
                                                <button className='cardBtn'>
                                                    <NavLink to={`/pastes/${paste?._id}`}>
                                                        <img src={viewIcon} alt="View" className='image-btn' />
                                                    </NavLink>
                                                </button>
                                                {/* delete */}
                                                <button className='cardBtn' onClick={() => handleDelete(paste?._id)}>
                                                    <img src={deleteIcon} className='image-btn' alt="Delete" />
                                                </button>
                                                {/* copy */}
                                                <button className='cardBtn' onClick={() => { navigator.clipboard.writeText(paste?.content)
                                                toast.success("Copied content successfully")}}>
                                                    <img src={copyIcon} className='image-btn' alt="Copy" />
                                                </button>
                                                {/* share */}
                                                <button className='cardBtn' onClick={() => {   
                                                    if (navigator.share){
                                                        navigator.share({
                                                            text: paste.content,
                                                            url: window.location.href
                                                        })
                                                        .then(() => toast.success("Shared successfully!"))
                                                        .catch((err) => toast.err("Share failed:" + err.message));
                                                    }
                                                    else{
                                                        toast.error("Sharing not Supported on this browser.");
                                                    }}}>
                                                        <img src={shareIcon} className='image-btn' alt="Share" />
                                                </button>
                                            </div>
                                            <div className='paste-date'>
                                                <img src={calenderIcon} className='paste-date-img' alt="date" />
                                                {formatDate(paste.createdAt)}
                                            </div>
                                        </div>
                                    </div>
                            )
                        }
                    )
                }
            </div>
            </div>
            
        </div>
    )
}

export default Paste
