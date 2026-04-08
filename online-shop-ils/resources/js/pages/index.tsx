import { Link } from '@inertiajs/react';
import { cyclist_clothings } from '@/routes';

export default function Index() {
    return (
        <div className="relative bg-[url('/images/home-bg.jpg')] bg-center bg-cover bg-no-repeat h-screen flex justify-center items-center sm:items-baseline">
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="absolute z-10 flex flex-col items-center my-12 space-y-12">
                <img src="/images/logo.png" alt="Mad Bikes logo" className="w-90 rounded-lg sm:w-142.5 sm:h-45 sm:rounded-[30px]" />
                <div className="flex flex-col items-center space-y-5">
                    <Link href={cyclist_clothings()}>
                        <button className="btn-home">Visit Store</button>
                    </Link>
                    <button className="btn-home">About Us</button>
                </div>
            </div>
        </div>
    );
}