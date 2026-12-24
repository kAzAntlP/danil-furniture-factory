import Image from "next/image";
import Link from "next/link";

export default function header() {
  return (
    <header className="bg-[#F7F5F1] max-w-[1440px] w-full mx-auto mb-5 mt-4 p-1 rounded-xl items-center flex-gird justify-between font-fill sticky top-0 z-50 w-full">
      <div className="mx-auto items-center flex justify-between mb-1">
        <div>
          <Image
            src="/HeaderLogo.jpeg"
            alt=""
            height={35}
            width={35}
            className="rounded-xl"
          />
        </div>
        <div className="mx-auto items-center flex justify-between">
          <input
            className="border border-gray-300 rounded-lg h-8 w-100 pl-2 pt-1"
            type="text" 
            placeholder="Искать на сайте"
          />
          <Link href="#" className="hover:opacity-60 transition-opacity">
            <Image
              src="/лупа.png"
              alt=""
              height={35}
              width={35}
              className="rounded-xl"
            />
          </Link>
        </div>

        <nav className="flex gap-5">
          <Link className="hover:opacity-60 transition-opacity" href="/">Главная</Link>
          <Link className="hover:opacity-60 transition-opacity" href="/stocks">Акции</Link>
          <Link className="hover:opacity-60 transition-opacity" href="/about">О нас</Link>
        </nav>

        {/* Телефон и кнопка */}
        {/* <div className="flex gap-5 items-center"> */}
          {/* <Link href="#" className="hover:opacity-60 transition-opacity">
            <p>+7 923 671 85 11</p>
            </Link> */}
          <div className="rounded-lg pt-1 pl-4 pr-4 hover:opacity-70 transition-opacity">
            <Link href="#">
              <Image
                src="/корзина.png"
                alt=""
                height={35}
                width={40}
                className=""
              />
            </Link>
            <p>Корзина</p>
          </div>
          {/* <Link href="#" className="bg-[#F2720C] text-white rounded-lg pt-1 pl-4 pr-4 hover:opacity-70 transition-opacity">
            <p>ПОЗВОНИТЬ</p>
            </Link> */}
        {/* </div> */}
      </div>

      {/* <div className="mx-auto items-center flex justify-between mb-1">

      </div> */}
    </header>
  );
}
