import EmployersListItem from '../employers_list_item/employers_list_item';

import './employers_list.css';
const EmployersList = () => {
    return (
       <ul className="app-list list-group">
            <EmployersListItem/>
            <EmployersListItem/>
            <EmployersListItem/>
       </ul>  
    )
}

export default EmployersList;