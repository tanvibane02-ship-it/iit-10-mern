
/*
export default function Course(info) {
    return <div>
        <h5>{info.title}</h5>
        <div>Duration: {info.duration} Hours</div>
        <div>Fees: Rs. {info.fees}/-</div>
    </div>
}
*/

// props with JS object destructuring
export default function Course({title, duration, fees}) {
    return <div className="course-card">
        <h5>{title}</h5>
        <div>Duration: {duration} Hours</div>
        <div>Fees: Rs. {fees}/-</div>
    </div>
}

