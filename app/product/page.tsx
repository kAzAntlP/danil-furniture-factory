import ProductInfo from "@/components/ProductInfo";

const product = [
    {
        name: "Кухня «Норд»",
        description: "Современная угловая кухня в скандинавском стиле. Сочетание натуральной текстуры дерева и матовых бежевых фасадов создаёт уютное и функциональное пространство. Лаконичный дизайн отлично впишется как в современную квартиру, так и в загородный дом.",
        card: "",
        price: 348000,
        oldPrice: 389700,
        image: "/Современная угловая кухня в бежево-деревянных тонах.png", 
    }
]

export default function Product() {
    return (
        <section>
            <ProductInfo
                name={product[0].name}
                description={product[0].description}
                card={product[0].card}
                price={product[0].price}
                oldPrice={product[0].oldPrice}
                image={product[0].image}
            />
        </section>
    );
}
