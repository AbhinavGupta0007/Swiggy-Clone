import { useSelector } from "react-redux"
import { Link } from "react-router";


export default function RestHeader(){

    const counter = useSelector(state=> state.cartslice.count);
    const x = useSelector(state=> state.cartslice.items);
    
    return (
        <div className="container w-[80%] mx-auto py-4 px-8 bg-gray-200 text-5xl flex justify-between items-center">
            <div>
                <p className="text-orange-600 font-bold">Swiggy</p>
            </div>
            <div>
                <Link to="/Checkout">
                {/* <p>Cart {`(${x.length})`}</p> */}
                <p>Cart {`(${counter})`}</p>
                </Link>
            </div>
        </div>
    )
}