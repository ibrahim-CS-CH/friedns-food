import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { MenuItem } from "@/tyeps/menu"

interface FoodCardProps {
    item: MenuItem,
    onAdd: (item: MenuItem)=>void
}

export function FoodCard ({item, onAdd}: FoodCardProps) {
    return (
        <Card>
             <CardHeader>
                <CardTitle>{item.name}</CardTitle>
                <CardDescription>
                    {item.description}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <span className="font-semibold">
                EGP {item.price}
                </span>

                <Button
                disabled={!item.is_avail}
                onClick={() => onAdd(item)}
                >
                    Add to order
                </Button>
            </CardContent>
        </Card>
    )
}