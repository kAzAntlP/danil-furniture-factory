import Image from "next/image";
import Link from "next/link";

type Props = {
    name: string;
    price: number;
    oldPrice: number;
    image: string;
}

export default function ProductCard({ name, price, oldPrice, image }: Props) {
    return (
        <div className="">
            <div className="bg-white">
                <div>
                    <Image
                        src={image}
                        alt=""
                        width={300}
                        height={300}
                        className="max-w rounded-xl"
                    />
                </div>
                <div>
                    <p className="text-2xl">{price.toLocaleString('ru-RU')} ₽ <span className="text-xs text-[#696969] line-through">{oldPrice} ₽ </span> </p>
                    <p>{name}</p>
                    <div className="flex gap-5 items-center mb-2">
                        <Link href="./product" className="bg-[#F2720C] text-white rounded-lg pt-1 pl-4 pr-4 hover:opacity-70 transition-opacity">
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