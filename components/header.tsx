import Image from "next/image";
import Link from "next/link";

/*
  Цвет старого фона для шапки 
  bg-[#F7F5F1] 

*/

export default function header() {
  return (
    <header className="bg-white max-w-[1440px] w-full mx-auto mb-5 mt-4 p-1 rounded-xl items-center flex-gird justify-between font-fredoka sticky top-0 z-50 w-full">
      <div className="mx-auto items-center flex justify-between mb-1">
        <div>
          <Link className="hover:opacity-60 transition-opacity" href="/">
            <Image
              src="/HeaderLogo.jpeg"
              alt=""
              height={45}
              width={45}
              className="rounded-xl ml-2"
            />
          </Link>
        </div>
        
        {/* ПОИСК */}
        <div className="mx-auto items-center flex justify-between">
          <input
            className="border border-gray-300 rounded-lg h-10 w-100 pl-2 pt-1"
            type="text" 
            placeholder="Искать на сайте"
          />
          <Link href="#" className="hover:opacity-60 transition-opacity">
            <Image
              src="/лупа.png"
              alt=""
              height={35}
              width={35}
              className="rounded-xl border border-gray-300 h-10 w-10 ml-2"
            />
          </Link>
        </div>

        {/* Навигация  */}
        <nav className="flex gap-5">
          <div className="rounded-lg pt-1 pl-4 pr-4 hover:opacity-70 transition-opacity ">
            <Link className="flex flex-col items-center" href="/stocks">
              <Image
                src="/discounts.png"
                alt=""
                height={15}
                width={25}
                className=""
              />
              <p>Акции</p>
            </Link>
          </div>
          <div className="rounded-lg pt-1 pl-4 pr-4 hover:opacity-70 transition-opacity ">
            <Link className="flex flex-col items-center" href="/about">
              <Image
                src="/about.png"
                alt=""
                height={25}
                width={25}
                className=""
              />
              <p>О нас</p>
            </Link>
          </div>
        </nav>

        {/* Телефон и кнопка */}
        {/* <div className="flex gap-5 items-center"> */}
          {/* <Link href="#" className="hover:opacity-60 transition-opacity">
            <p>+7 923 671 85 11</p>
            </Link> */}
          <div className="rounded-lg pt-1 pl-4 pr-4 hover:opacity-70 transition-opacity ">
            <Link className="flex flex-col items-center" href="#">
              <Image
                src="/shopping-cart.png"
                alt=""
                height={25}
                width={25}
                className=""
              />
              <p>Корзина</p>
            </Link>
          </div>
          {/* <Link href="#" className="bg-[#F2720C] text-white rounded-lg pt-1 pl-4 pr-4 hover:opacity-70 transition-opacity">
            <p>ПОЗВОНИТЬ</p>
            </Link> */}
        {/* </div> */}
      </div>


    </header>
  );
}
