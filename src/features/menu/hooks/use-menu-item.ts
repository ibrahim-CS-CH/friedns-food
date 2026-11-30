import { supabase } from "@/lib/supabase";
import type { MenuItem } from "@/tyeps/menu";
import { useQuery } from "@tanstack/react-query";

export function useMenuItem () {
    return useQuery({
        queryKey: ["menu-items"],
        queryFn: async():Promise<MenuItem[]> => {
            const {data, error} = await supabase
            .from("menu_items")
            .select("*")
            .order("created_at", {ascending: false});
            if(error) {
                throw error;
            }
            return data as MenuItem[]
        }
    })
}