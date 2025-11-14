import React from "react";

export default async function ({params} : {params : Promise<{splash : string}>}) {
    const {splash} = await params
    return (
        <div>
            slug {splash}
        </div>
    )
}
// yeh optional hai ager hai to theek hai warna koi baat nahi jaise ki dekho aise ager userne /profile iske badd kuch aur diya to theek hai jaise profile/name/hasnain/raza/new   to theek hai kyunki profile/[[...splash]]/page,tsx aise hai lekin ager maanlo user ne bas /profile hi diya ager chai page ...splash ke andar hai lekin fhir bhi woh page ko apne parent ko trasfor kar dega aur render ho jayega