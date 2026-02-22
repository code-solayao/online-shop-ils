import { Link } from '@inertiajs/react'
import { route } from 'ziggy-js'

export default function Index() {
    return (
        <div className="relative bg-[url('/images/home-bg.jpg')] bg-center bg-cover bg-no-repeat h-screen">
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="relative z-10 flex flex-col items-center">
                <img src="/images/logo.png" alt="Mad Bikes logo" className="w-142.5 h-45 rounded-[30px] my-12" />
                <div className="flex flex-col items-center space-y-5">
                    {/* <Link href={route('about')}> */}
                        <button className="btn-home">Visit Store</button>
                    {/* </Link> */}
                    <button className="btn-home">About Us</button>
                </div>
            </div>
        </div>
    );
}