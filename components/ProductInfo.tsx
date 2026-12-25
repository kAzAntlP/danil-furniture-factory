import Link from "next/link"
import Image from "next/image"

type Props = {
    name: string;
    description: string;
    card: string[];
    price: number;
    oldPrice: number;
    image: string;
}

export default function ProductInfo ({name, description, card, price, oldPrice, image}: Props) {
    return (
        <div className="bg-white flex max-w-[1440px] mx-auto w-full mt-10 font-fredoka mb-100">
            <div className="">
                <Image
                    src={image}
                    alt=""
                    width={600}
                    height={600}
                    className="rounded-xl max-w-[600px] max-h-[600px]"
                />
            </div>         
            <div className="max-w-[700px] mt-20 ml-10">
                <p className="text-4xl mb-6">{name}</p>
                <p>{description}</p>
                {/* <Image 
                    src={card}
                    alt=""
                    width={0}
                    height={0}
                    className="mb-6"
                /> */}
                <p>{price.toLocaleString('ru-RU')} ₽<span className="text-[#696969] text-xs ml-2 line-through">{oldPrice} ₽</span></p>
                <div className="flex gap-5 items-center">
                        <Link href="#" className="bg-[#F22F0C] text-white rounded-lg pt-1 pl-4 pr-4 hover:opacity-70 transition-opacity">
                            <p>В КОРЗИНУ</p>
                        </Link>
                </div>
            </div>   
        </div>
    )
}