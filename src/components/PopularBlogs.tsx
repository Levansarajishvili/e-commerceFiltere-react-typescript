import { MessageCircle, ThumbsUp } from "lucide-react";

const PopularBlogs = () => {
    const blogs = [
        {
            title: "My blog title 1",
            author: "Levan",
            likes: 200,
            comments: 44,
        },

          {
            title: "My blog title 2",
            author: "Kakha",
            likes: 300,
            comments: 300,
        },

          {
            title: "My blog title 3",
            author: "Giorgi",
            likes: 180,
            comments: 35,
        },

          {
            title: "My blog title 4",
            author: "Koba",
            likes: 400,
            comments: 144,
        },
    ]
 
 
    return  <div className="bg-white p-5 w-[23rem] mt-4 border ml-5 rounded">
        <h2 className="text-xl font-bold mb-5">Popular Blogs</h2>
        <ul>
            {blogs.map((blog, index) => (
                <li key={index} className="mb-4">
                    <div className="flex flex-col items-center md:flex justify-between items-center">
                        <span className="font-bold mb-2">{blog.title}</span>
                        <span>Publish by {blog.author}</span>
                        <div className="flex items-center mt-2">
                            <MessageCircle size={16}/>
                            <span className="text-gray-500 mr-5 ml-1">{blog.likes}</span>

                            <ThumbsUp size={16} />
                            <span className="text-gray-500 mr-5 ml-1">{blog.comments}</span>

                        </div>
                    </div>
                </li>
            ))}
        </ul>
    </div>
}

export default PopularBlogs;
