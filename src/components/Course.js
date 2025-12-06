import CourseCard from "./CourseCard";

function Course() {
    const course = {
        title: "React Course 2025",
        subTitle: "Learn React For Beginners",
        price: "$89.99",
        courseImg: "https://miro.medium.com/v2/resize:fit:4800/format:webp/1*ro5GItVg4kYsSQ7KkMEwNg.jpeg"
    };
    return (
        <>
            <div className="row">
                <div className="col-3">
                    <CourseCard course={course}/>
                </div>
                <div className="col-3">
                    <CourseCard course={course}/>
                </div>
            </div>
        </>

    );
}

export default Course;
