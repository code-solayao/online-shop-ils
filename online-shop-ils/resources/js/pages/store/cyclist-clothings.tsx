import StoreLayout from "@/layouts/store-layout";
import { ReactElement } from "react";

export default function CyclistClothings() {
    return (
        <div>
            Cyclist Clothings
        </div>
    );
}

CyclistClothings.layout = (page: ReactElement) => <StoreLayout children={page} />