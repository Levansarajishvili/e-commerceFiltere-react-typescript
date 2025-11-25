import { Link } from "react-router-dom";


interface BookCartProps {
    id: string;
    title: string;
    image: string;
    price: number
}

const BookCard: React.FC<BookCartProps> = ({id, title, image, price}) => {
  return <div className="border p-4 rounded">
      <Link to={`/product/${id}`}>
         
      </Link>
    </div>
}

export default BookCard
