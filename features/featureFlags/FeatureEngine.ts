import { getClientConfig } from "@/core/config/clientLoader";
import { Features } from "@/types/clientConfig";


export async function checkFeature(feature: keyof Features){
   
    const config = await getClientConfig()

     return config.features[feature]?.enabled ?? false


    }