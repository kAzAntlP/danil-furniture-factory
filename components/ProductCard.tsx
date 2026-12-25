import Image from "next/image";
import Link from "next/link";

type Props = {
    name: string;
    price: number;
    oldPrice: number;
    image: string;
    id: number;
}

export default function ProductCard({ name, price, oldPrice, image, id }: Props) {
    return (
        <div className="">
            <div className="bg-white mt-10">
                <div className="mb-2">
                    <Image      
                        src={image}
                        alt="card"
                        width={300}
                        height={400}
                        className="w-[300px] h-[250px] object-cover rounded-xl"
                    />
                </div>
                <div>
                    <p className="text-2xl">{price.toLocaleString('ru-RU')} ₽ <span className="text-xs text-[#696969] line-through">{oldPrice} ₽ </span> </p>
                    <p className="mb-2">{name}</p>
                    <div className="flex gap-5 items-center mb-2">
                        <Link href={`/product/${id}`} className="bg-[#F2720C] text-white rounded-lg pt-1 pl-4 pr-4 hover:opacity-70 transition-opacity">
                            <p>ПОДРОБНЕЕ</p>
                        </Link>
                    </div>
                    <div className="flex gap-5 items-center">
                        <Link href="#" className="bg-[#F22F0C] text-white rounded-lg pt-1 pl-4 pr-4 hover:opacity-70 transition-opacity">
                            <p>В КОРЗИНУ</p>
                        </Link>
                    </div>

                </div>
            </div>
        </div>
    )
}