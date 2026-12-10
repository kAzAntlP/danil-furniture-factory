import Image from "next/image";
import Link from "next/link";

// max-w-[1440px]

export default function Footer() {
    return (
        <div className="bg-[#F7F5F1] pr-125 w-full mx-auto mb-5 mt-4 p-1 rounded-xl items-center flex gap-4 justify-end font-fill p-3">
                {/* <div>
                    <p>Наши сотсети</p>
                    <Image
                        src=""
                        alt=""
                        height={35}
                        width={35}
                        className="rounded-xl"
                    />
                </div> */}
                <Link href="#" className="hover:opacity-60 transition-opacity">
                    <p>+7 923 671 85 11</p>
                </Link>
                <Link href="#" className="bg-[#F22F0C] text-white rounded-lg pt-1 pl-4 pr-4 hover:opacity-70 transition-opacity">
                    <p>КОРЗИНА</p>
                </Link>
        </div>
    );
}
