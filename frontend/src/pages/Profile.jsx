import React, { useState, useEffect } from 'react'
import {useSelector} from 'react-redux'
import { updateUserStart,updateUserSuccess,updateUserFailure,deleteUserStart,deleteUserSuccess,deleteUserFailure,signOutStart,signOutSuccess,signOutFailure  } from '../redux/userSlice';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { uploadAvatarFromUrl } from '../utils/cloudinary';


export default function Profile() {
  const { currentUser, loading, error } = useSelector(state => state.user);
  const dispatch=useDispatch();
  const [file, setFile] = useState(undefined);
  const [filePerc, setFilePerc] = useState(0);
  const [fileUploadError, setFileUploadError] = useState(false);
  const [formData, setFormData] = useState({});
  const [updateSuccess, setUpdateSuccess] = useState(false);
  const [deleteSuccess, setDeleteSuccess] = useState(false);
  const [signOutSuccess, setSignOutSuccess] = useState(false);
  const [userListings, setUserListings] = useState(null);
  const [showListingsError, setShowListingsError] = useState(false);
  const [showListingsLoading, setShowListingsLoading] = useState(false);
  const [showListingsSuccess, setShowListingsSuccess] = useState(false);
  const [showListings, setShowListings] = useState(false);
  const [listingDeleteError, setListingDeleteError] = useState(false);


  useEffect(() => {
    const checkAndUploadAvatar = async () => {
      let avatar = currentUser?.rest?.avatar || currentUser.avatar;
      if (avatar && avatar.includes('googleusercontent.com')) {
        try {
          // Upload lên Cloudinary
          const cloudinaryUrl = await uploadAvatarFromUrl(avatar);
          // Cập nhật lại avatar cho user (gọi API update user)
          await fetch(`/api/user/update/${currentUser?.rest?._id || currentUser._id}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ avatar: cloudinaryUrl }),
            credentials: "include",
          });
          // Reload lại trang hoặc cập nhật state user nếu cần
          
        } catch (err) {
          console.error('Upload avatar to Cloudinary failed:', err);
        }
      }
    };
    if (currentUser) checkAndUploadAvatar();
  }, [currentUser]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };
  const handleSubmit = async(e) => {
    e.preventDefault();
    try{
      dispatch(updateUserStart());
      const userId = currentUser?.rest?._id;
      // hoặc currentUser._id nếu không lồng rest
      const res = await fetch(`/api/user/update/${currentUser?.rest?._id ||currentUser._id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
        credentials: "include",
      });

      const data=await res.json();
      if (data.success === false){
        dispatch (updateUserFailure(data.message));
        return;
      }

      dispatch(updateUserSuccess(data));
      setUpdateSuccess(true);
    }catch(error){
      setUpdateSuccess(false);
      dispatch(updateUserFailure(error.message));
    }
  };

  const handleDelete = async() => {
    try{
      const res = await fetch(`/api/user/delete/${currentUser?.rest?._id ||currentUser._id}`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = await res.json();
      if (data.success === false){
        dispatch(deleteUserFailure(data.message));
      }
      dispatch(deleteUserSuccess(data));
      setDeleteSuccess(true);
    }catch(error){
      
      dispatch(deleteUserFailure(error.message));
    }
  }

  const handleSignOut = async() => {
    try{
      const res = await fetch(`/api/auth/signout`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      const data = await res.json();
      if (data.success === false){
        dispatch(deleteUserFailure(data.message));
        return;
      }
      dispatch(deleteUserSuccess(data));
      
    }catch(error){
      
      dispatch(deleteUserFailure(error.message));
    }
  }


  const handleShowListings = async () => {
    try {
      setShowListingsError(false);
      const res = await fetch(`/api/user/listings/${currentUser?.rest?._id || currentUser._id}`, {
        credentials: 'include',
      });
      const data = await res.json();
      if (data.success === false) {
        setShowListingsError(true);
        return;
      }

      setUserListings(data);
    } catch (error) {
      setShowListingsError(true);
    }
  };

  const handleListingDelete = async (listingId) => {
    try {
      const res = await fetch(`/api/listing/delete/${listingId}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      const data = await res.json();
      if (data.success === false) {
        console.log(data.message);
        return;
      }

      setUserListings((prev) =>
        prev.filter((listing) => listing._id !== listingId)
      );
    } catch (error) {
      console.log(error.message);
    }
  };




  return (
    <div className=' p-3 max-w-lg mx-auto'>
      <h1 className='text-3xl font-semibold text-center my-7'>Profile</h1>
      <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
      <img  className='rounded-full cursor-pointer self-center mt-2  h-24 w-24 object-cover'
                      src={currentUser?.rest?.avatar || currentUser.avatar|| 'URL_MOT_ANH_MAC_DINH'}

                      alt='profile'
                    />
        <input type="text" className='border p-3 rounded-lg' placeholder='Name'
        id='username'
        name='username'
        defaultValue={currentUser?.rest?.username || currentUser.username} 
        onChange={handleChange}/>
        <input type="email" className='border p-3 rounded-lg' placeholder='Email' 
        id='email'
        name='email'
        defaultValue={currentUser?.rest?.email || currentUser.email}  
        onChange={handleChange}/>
        <input type="password" className='border p-3 rounded-lg' placeholder='Password' 
        id='password'
        name='password'
        defaultValue={currentUser?.rest?.password || currentUser.password}  
        onChange={handleChange}/>
        <button  className='bg-slate-700 text-white p-3 rounded-lg uppercase hover:opacity-95'>
        {loading ? 'Đang cập nhật...' : 'cập nhật'}
          
        </button>
        <Link className='bg-green-700 text-white p-3 rounded-lg uppercase hover:opacity-95 text-center ' to='/create-listing'>
            
              Tạo bài đăng
            
        </Link>
      </form>

      <div className="flex justify-between items-center mt-5">
        <span onClick={handleDelete} className='text-red-700 cursor-pointer'>Delete Account</span>
        <span onClick={handleSignOut} className='text-red-700 cursor-pointer'>Sign Out</span>
      </div>
    
    <p className='text-red-500 mt-5 text-center'>{error ? error : ''}</p>
    <p className='text-green-700 mt-5 text-center'>{updateSuccess ? 'Cập nhật thành công' : ''}</p>
   

    <button onClick={handleShowListings} className='text-green-700 w-full'>
        Show Bài đăng
      </button>
      <p className='text-red-700 mt-5'>
        {showListingsError ? 'Error showing listings' : ''}
      </p>

      {userListings && userListings.length > 0 && (
        <div className='flex flex-col gap-4'>
          <h1 className='text-center mt-7 text-2xl font-semibold'>
            Bài đăng của bạn
          </h1>
          {userListings.map((listing) => (
            <div
              key={listing._id}
              className='border rounded-lg p-3 flex justify-between items-center gap-4'
            >
              <Link to={`/listing/${listing._id}`}>
                <img
                  src={listing.imageUrls[0]}
                  alt='listing cover'
                  className='h-16 w-16 object-contain'
                />
              </Link>
              <Link
                className='text-slate-700 font-semibold  hover:underline truncate flex-1'
                to={`/listing/${listing._id}`}
              >
                <p>{listing.name}</p>
              </Link>

              <div className='flex flex-col item-center'>
                <button
                  onClick={() => handleListingDelete(listing._id)}
                  className='text-red-700 uppercase'
                >
                  Delete
                </button>
                <Link to={`/update-listing/${listing._id}`}>
                  <button className='text-green-700 uppercase'>Edit</button>
                </Link>
              </div>
            </div>
          ))}

        </div>
      )}
    </div>
  );
}
