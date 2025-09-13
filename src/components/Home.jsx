import React, { useEffect ,useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { addToPastes, updateToPastes } from '../redux/pasteSlice';
import toast from 'react-hot-toast'
import copyIcon from '../assets/copy.png'



const Home = () => {
    const [title,setTitle] = useState("");
    const [value,setValue] = useState('');
    const [searchParams,setSearchParam] = useSearchParams();
    const pasteId = searchParams.get("pasteId");
    const dispatch = useDispatch();
    const allPastes = useSelector((state) => state.paste.pastes);


    useEffect(() => {
        if(pasteId){
            const paste = allPastes.find((p) => p._id === pasteId);
            if(paste) {
                setTitle(paste.title);
                setValue(paste.content);
            }
        }
    },[pasteId,allPastes])

    function createPaste(){
        const paste = {
            title: title,
            content: value,
            _id: pasteId ||
                Date.now().toString(36),
            createdAt: new Date().toISOString(),
        }

        if(pasteId) {
            //update
            dispatch(updateToPastes(paste));
        }
        else{
            //create
            dispatch(addToPastes(paste));
        }

        //after creation or updation
        setTitle('');
        setValue('');
        setSearchParam({});
    }


    return ( 
        <div>
            <div className='div-home'>
                <input 
                    className='input-home'
                    type="text" 
                    placeholder='enter title here...'
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <button className='button-home' onClick={createPaste}>
                    {
                        pasteId ? "Update My Paste" : "Create My Paste"
                    }
                </button>
            </div>
            <div className='div-text'>
                <textarea
                    className='textArea-home'
                    value={value}
                    placeholder='Enter Contant here....'
                    onChange={(e) => setValue(e.target.value)}
                    rows={30}
                />
                <button className='text-copy-btn' onClick={() => { navigator.clipboard.writeText(value)
                toast.success("Copied content successfully")}}>
                    <img src={copyIcon} className='text-img-btn' alt="Copy" />
                </button>
            </div>
        </div>
    )
}

export default Home
