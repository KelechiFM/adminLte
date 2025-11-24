import Image from 'next/image';

const Navbar = ( ) => {
    return (
        <>
            <nav className="flex items-center justify-between p-4 bg-gray-800 text-white">
                
                <div>
                    Admin<span className='text-blue-800 italic'>LTE</span>
                </div>

               <ul className="flex space-x-4">
                    <li>Home</li>
                    <li>Documents</li>
                    <li>Premium Templates</li>
                    <li>Blog</li>
               </ul>
                <button className='rounded-full border border-white px-3 py-3'>Subscribe</button>
            </nav>

            <div className='text-white items-center bg-blue-950'>
                <p className='space-x-4 items-center justify-center flex text-3xl font-bold p-4 '>
                    AdminLTE Bootstrap Admin Dashboard Template
                </p>
                <p className=' flex space-x-4 p-4 items-center justify-center '>
                    Best open source admin dashboard & control panel theme. Built on top of Bootstrap,
                    AdminLTE provides a <br />     
                </p>
                <p className='justify-center items-center flex'>range of responsive, reusable, and commonly used components.</p>
                
                <div className='flex space-x-4 p-4 items-center justify-center '>
                    <button className='rounded-md border px-3 py-3 border-white'>Download</button>
                    <button className='rounded-md border px-3 py-3 border-white' > Live Preview</button>
                    <button className='rounded-md border px-3 py-3 border-white' >Go Pro</button>
                    <button className='rounded-md border px-3 py-3 border-white' >Docs</button>
                </div>
            </div>
            <div>
                <Image src="/hero-pic.png" alt="Banner Image" width={1920} height={600} />
            </div>
        </>
    )
};
export default Navbar;