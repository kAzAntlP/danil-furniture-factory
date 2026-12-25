import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
    return (
        <section className=" max-w-[1440px] w-full mx-auto mb-110 mt-5 rounded-xl items-center flex justify-between font-fredoka">
            <div>
                <Image
                    src="/404.jpg"
                    alt=""
                    width={1400}
                    height={1400}
                    className="rounded-xl max-w-[700px]"
                />
            </div>
            <div className="ml-10 mr-50">
                <p className="text-3xl mb-10 text-[#ff0000]">Страница не найдена</p>
                {/* <p>404 Page not found</p> */}
                <p>Извините, но такой страницы нет на нашем сайте. Возможно,
                    вы ввели неправильный адрес или страница была удалена. 
                    Попробуйте вернуться на 
                    <Link className="hover:opacity-60 transition-opacity" href="/"> Гланую</Link>.</p>
            </div>
        </section>
    );
}
