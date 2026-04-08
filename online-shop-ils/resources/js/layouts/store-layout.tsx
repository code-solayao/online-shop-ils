import { Link, usePage } from '@inertiajs/react';
import { AppLayoutProps } from '@/types';
import { home } from '@/routes';

export default function StoreLayout({ children }: AppLayoutProps) {
    const navItem = "text-white float-start text-center text-[19px] w-32.5 cursor-pointer hover:bg-gray-600";

    return (
        <>
            <div className="relative bg-[url('/images/page-bg.jpg')] bg-center bg-cover bg-no-repeat h-screen">
                <div className="absolute w-full p-2">
                    <img src="/images/logo.png" alt="Mad Bikes logo" className="w-125 h-40 rounded-t-[35px]" />
                    <div>
                        <nav className="bg-gray-500 overflow-auto w-full">
                            <ul className="m-0 p-0 leading-10 list-none">
                                <li className={navItem}>Bikes</li>
                                <li className={navItem}>
                                    <a href="#">Bike Parts</a>
                                </li>
                                <li className={navItem}>
                                    <a href="#">About Us</a>
                                </li>
                            </ul>
                            <div className="float-end">
                                <div className="text-white cursor-pointer hover:bg-gray-600">
                                    <Link href={home()}>
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" className="size-6 mt-2">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                        </nav>
                    </div>
                    <main>
                        {children}
                    </main>
                </div>
            </div>
        </>
    );
}