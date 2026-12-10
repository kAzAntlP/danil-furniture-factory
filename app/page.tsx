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
    id: 1,
    name: "Кухня «Норд»",
    price: 348000,
    oldPrice: 389700,
    image: "/modern-kitchen-interior-one.jpg"
  },
  {
    id: 2,
    name: "Кухня «Осло»",
    price: 299000,
    oldPrice: 0,
    image: "/modern-kitchen-interior-two.jpg"
  },
  {
    id: 3,
    name: "Шкаф «Сонома»",
    price: 42800,
    oldPrice: 0,
    image: "/modern-kitchen-interior-three.jpg"
  },
  {
    id: 4,
    name: "Стол «Лофт»",
    price: 21400,
    oldPrice: 0,
    image: "/modern-kitchen-interior-four.jpg"
  },

]

const sofa = [
  {
    id: 5,
    name: "Стул «Вена»",
    price: 8900,
    oldPrice: 11200,
    image: "/sofa-one.jpg"
  },
  {
    id: 6,
    name: "Стул «Милан»",
    price: 12400,
    oldPrice: 0,
    image: "/sofa-two.jpg"
  },
  {
    id: 7,
    name: "Стул «Оксфорд»",
    price: 15800,
    oldPrice: 18500,
    image: "/sofa-three.jpg"
  },
  {
    id: 8,
    name: "Стул «Берген»",
    price: 6700,
    oldPrice: 0,
    image: "/sofa-four.jpg"
  },
]

const table = [
  {
    id: 9,
    name: "Стол «Лофт»",
    price: 21400,
    oldPrice: 0,
    image: "/table-one.jpg"
  },
  {
    id: 10,
    name: "Стол «Сканди»",
    price: 34800,
    oldPrice: 42000,
    image: "/table-two.jpg"
  },
  {
    id: 11,
    name: "Стол «Прованс»",
    price: 28900,
    oldPrice: 0,
    image: "/table-three.webp"
  },
  {
    id: 12,
    name: "Стол «Модерн»",
    price: 45600,
    oldPrice: 52000,
    image: "/table-four.webp"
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

        {/* Карточки  */}
        <div className="flex justify-center gap-12">
          {/* {product.map((p) => (
            <ProductCard
              key={p.name}
              name={p.name}
              price={p.price}
              oldPrice={p.oldPrice}
              image={p.image}
            />
          ))} */}
          <ProductCard
            name={product[0].name}
            price={product[0].price}
            oldPrice={product[0].oldPrice}
            image={product[0].image}
            id={product[0].id}
          />
          <ProductCard
            name={product[1].name}
            price={product[1].price}
            oldPrice={product[1].oldPrice}
            image={product[1].image}
            id={product[1].id}
          />
          <ProductCard
            name={product[2].name}
            price={product[2].price}
            oldPrice={product[2].oldPrice}
            image={product[2].image}
            id={product[2].id}
          />
          <ProductCard
            name={product[3].name}
            price={product[3].price}
            oldPrice={product[3].oldPrice}
            image={product[3].image}
            id={product[3].id}
          />
        </div>
        <div className="flex justify-center gap-12">
          <ProductCard
            name={sofa[0].name}
            price={sofa[0].price}
            oldPrice={sofa[0].oldPrice}
            image={sofa[0].image}
            id={sofa[0].id}
          />
          <ProductCard
            name={sofa[1].name}
            price={sofa[1].price}
            oldPrice={sofa[1].oldPrice}
            image={sofa[1].image}
            id={sofa[1].id}
          />
          <ProductCard
            name={sofa[2].name}
            price={sofa[2].price}
            oldPrice={sofa[2].oldPrice}
            image={sofa[2].image}
            id={sofa[2].id}
          />
          <ProductCard
            name={sofa[3].name}
            price={sofa[3].price}
            oldPrice={sofa[3].oldPrice}
            image={sofa[3].image}
            id={sofa[3].id}
          />
        </div>
        <div className="flex justify-center gap-12">
          <ProductCard
            name={table[0].name}
            price={table[0].price}
            oldPrice={table[0].oldPrice}
            image={table[0].image}
            id={table[0].id}
          />
          <ProductCard
            name={table[1].name}
            price={table[1].price}
            oldPrice={table[1].oldPrice}
            image={table[1].image}
            id={table[1].id}
          />
          <ProductCard
            name={table[2].name}
            price={table[2].price}
            oldPrice={table[2].oldPrice}
            image={table[2].image}
            id={table[2].id}
          />
          <ProductCard
            name={table[3].name}
            price={table[3].price}
            oldPrice={table[3].oldPrice}
            image={table[3].image}
            id={table[3].id}
          />
        </div>
      </div>
    </section>


  );
}
