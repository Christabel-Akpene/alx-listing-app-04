import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";
import PropertyDetail from "@/components/property/PropertyDetail";

export default function PropertyPage(){
    const router = useRouter();
    const { id } = router.query;
    const [property, setProperty] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;
        const fetchProperty = async () => {
            try {
                const response = await axios.get(`/api/properties/${id}`);
                setProperty(response.data)
            }
            catch(error){
                console.log("Error", error)
            }
            finally{
                setLoading(false);
            }
        }
        fetchProperty();
    }, [id])

    if (!property){
        return <p className="text-center text-2xl"> Property not found</p>;
    }

    return (
      <div>
        {loading && <p className="text-center text-2xl">Loading .... </p>}
        {property && <PropertyDetail property={property} />}
      </div>
    );
}