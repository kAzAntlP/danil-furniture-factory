import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";

//  w-full
// text-xs    12px   мелкий, подписи
// text-sm    14px   второстепенный текст
// text-base  16px   обычный
// text-lg    18px
// text-xl    20px
// text-2xl   24px
// text-3xl   30px   заголовки секций
// text-4xl   36px

const product = [
  {
    name: "Кухня «Норд»",
    price: 348000,
    oldPrice: 389700,
    image: "/Современная угловая кухня в бежево-деревянных тонах.png"
  },
  {
    name: "Кухня «Осло»",
    price: 299000,
    oldPrice: 0,
    image: "/Современная угловая кухня в бежево-деревянных тонах.png"
  },
  {
    name: "Шкаф «Сонома»",
    price: 42800,
    oldPrice: 0,
    image: "/Современная угловая кухня в бежево-деревянных тонах.png"
  },
  {
    name: "Стол «Лофт»",
    price: 21400,
    oldPrice: 0,
    image: "/Современная угловая кухня в бежево-деревянных тонах.png"
  },
]

export default function Home() {
  return (
    <section className="max-w-[1440px] mx-auto w-full font-fill mb-100">
      <div className="bg-white w-full">
        <div className="max-w-6xl mx-auto">
          <Image
            src="/MainPage.jpeg"
            alt=""
            width={1239}
            height={756}
            className="w-full rounded-xl "
          />
        </div>

        {/* Карточки */}
        <div className="flex justify-center gap-6 ">
          {product.map((p) => (
            <ProductCard
              key={p.name}
              name={p.name}
              price={p.price}
              oldPrice={p.oldPrice}
              image={p.image}
            />
          ))}
        </div>
      </div>
    </section>


  );
}
