/*
// hardcoding list items
export default function CountryList() {
    const countries = ["India", "SriLanka", "Singapur", "Nepal", "Bhutan"]
    return <div>
        <ul>
            <li>{countries[0]}</li>
            <li>{countries[1]}</li>
            <li>{countries[2]}</li>
            <li>{countries[3]}</li>
        </ul>
    </div>
}
*/

/*
// using loop
export default function CountryList() {
    const countries = ["India", "SriLanka", "Singapur", "Nepal", "Bhutan"]
    // use a loop to collect list of react elements from the list of values
    const listItems = []
    for(const country of countries)
        listItems.push(<li>{country}</li>)
    return <div>
        <ul>
            {listItems}
        </ul>
    </div>
}
*/

// efficient & most common method of rendering lists is to use list.map() to generate
//  the list of react elements to display.
// for correct management of the list (add new item, delete item) at runtime, each element in
//  list must have unique key.
export default function CountryList() {
    const countries = ["India", "SriLanka", "Singapur", "Nepal", "Bhutan"]
    return <div>
        <ul>
            {countries.map(item => <li key={item}>{item}</li>)}
        </ul>
    </div>
}
