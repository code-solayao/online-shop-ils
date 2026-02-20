
export default function Index() {
    return (
        <div className="relative bg-[url('/images/home-bg.jpg')] bg-center bg-cover bg-no-repeat h-screen">
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="relative z-10 flex flex-col items-center space-y-10">
                <img src="/images/logo.png" alt="Mad Bikes logo" className="w-142.5 h-45 rounded-[30px]" />
                <button className="btn-home">Visit Store</button>
                <button className="btn-home">About Us</button>
            </div>
        </div>
    );
}