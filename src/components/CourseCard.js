function CourseCard(props) {
    const {title, subTitle, price, courseImg} = props.course; 

    return (
        <div className="card">
            <img src={courseImg} className="card-img-top" alt={title} />
            <div className="card-body">
                <h5 className="card-title">{title}</h5>
                <p className="card-text">{subTitle}</p>
                <h3 className="card-text">{price}</h3>
                <a href="#" className="btn btn-primary">Buy Now</a>
            </div>
        </div>
    )
}

export default CourseCard;
