
// to display one Book information
export default function BookCard({id, title, author, category, price}) {
    return <div className="border border-black p-2 d-inline-block m-2 w-25">
        <h4>{title}</h4>
        <div>by {author}</div>
        <div>Category: {category}</div>
        <div>Price: Rs.{price}/-</div>
    </div>
}
