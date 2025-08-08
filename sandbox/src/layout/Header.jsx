const Header = () => {
  return (
    <>
      <header>
        <nav className="w-full flex justify-around items-center bg-amber-600 gap-2 p-2 ">
          <a className="cursor-pointer">
            <img src="https://www.icicibank.com/content/dam/icicibank-revamp/images/icici-logo/icici%20header%20logo.png" />
          </a>
          <div className="w-full flex flex-column md:flex-row justify-around items-center">
            <a className="text-white cursor-pointer hover:text-amber-800 ease-in-out duration-150">
              Personal
            </a>
            <a className="text-white cursor-pointer hover:text-amber-800 ease-in-out duration-150">
              NRI
            </a>
            <a className="text-white cursor-pointer hover:text-amber-800 ease-in-out duration-150">
              Business
            </a>
          </div>
          <div>
            <button className="bg-white cursor-pointer hover:bg-amber-800 text-black hover:text-white hover:font-bold rounded-2xl py-1 px-2 ease-in-out duration-150">
              Login
            </button>
          </div>
        </nav>
      </header>
    </>
  );
};
export default Header;
