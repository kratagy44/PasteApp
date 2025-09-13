import React from 'react'
import {  useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';


const ViewPaste = () => {

    const {id} = useParams();
    const allPastes = useSelector((state) => state.paste.pastes);

    const paste = allPastes.filter((p) => p._id === id)[0];
    console.log("Final Paste:",paste);

    return (
        <div>
        <div className='div-home'>
            <input 
                className='input-home'
                type="text" 
                placeholder='enter title here'
                value={paste.title}
                disabled
                onChange={(e) => setTitle(e.target.value)}
            />
            {/* <button className='button-home' onClick={createPaste}>
                {
                    pasteId ? "Update My Paste" : "Create My Paste"
                }
            </button> */}
        </div>
        <div>
            <textarea
                className='textArea-home'
                value={paste.content}
                placeholder='Enter Contant here....'
                disabled
                onChange={(e) => setValue(e.target.value)}
                rows={30}
            />
        </div>
        </div>
    )
} 

export default ViewPaste
