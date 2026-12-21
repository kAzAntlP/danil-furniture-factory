import Image from "next/image";
import Link from "next/link";

export default function header() {
  return (
    <header className="bg-[#F7F5F1] max-w-[1440px] w-full mx-auto mb-5 mt-4 p-1 rounded-xl items-center flex justify-between font-fill">
      <div>
        <Image
          src="/HeaderLogo.jpeg"
          alt=""
          height={35}
          width={35}
          className="rounded-xl"
        />
      </div>

      {/* Навигация */}
      <nav className="flex gap-5">
        <Link className="hover:opacity-60 transition-opacity" href="/">Главная</Link>
        <Link className="hover:opacity-60 transition-opacity" href="/stocks">Акции</Link>
        <Link className="hover:opacity-60 transition-opacity" href="/about">О нас</Link>
      </nav>

      {/* Телефон и кнопка */}
      <div className="flex gap-5 items-center">
        <Link href="#" className="hover:opacity-60 transition-opacity">
          <p>+7 923 671 85 11</p>
        </Link>
        <Link href="#" className="bg-[#F22F0C] text-white rounded-lg pt-1 pl-4 pr-4 hover:opacity-70 transition-opacity">
          <p>КОРЗИНА</p>
        </Link>
        {/* <Link href="#" className="bg-[#F2720C] text-white rounded-lg pt-1 pl-4 pr-4 hover:opacity-70 transition-opacity">
          <p>ПОЗВОНИТЬ</p>
        </Link> */}
      </div>
    </header>
  );
}
