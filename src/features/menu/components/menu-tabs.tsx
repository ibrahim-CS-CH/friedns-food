import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { MealType, MenuItem } from "@/tyeps/menu";
import { menuItems } from "../menu-data";
import { FoodCard } from "./food-card";

interface MenuTabsProps {
    onAdd: (item: MenuItem)=>void
}

export function MenuTabs ( { onAdd }:MenuTabsProps ){

    const renderMenu = (category: MealType) => {
        const items = menuItems.filter(
          (item) =>
            item.category === category && item.is_avail
        );
    
        return (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <FoodCard
                key={item.id}
                item={item}
                onAdd={onAdd}
              />
            ))}
          </div>
        );
      };
      return (
        <Tabs defaultValue="breakfast" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="breakfast" className={"cursor-pointer"}>
              Breakfast
            </TabsTrigger>
    
            <TabsTrigger value="lunch" className={"cursor-pointer"}>
              Lunch
            </TabsTrigger>
          </TabsList>
    
          <TabsContent value="breakfast" className="mt-6">
            {renderMenu("breakfast")}
          </TabsContent>
    
          <TabsContent value="lunch" className="mt-6">
            {renderMenu("lunch")}
          </TabsContent>
        </Tabs>
      );
    
    }