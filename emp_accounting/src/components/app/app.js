import AppInfo from '../app_info/app_info';
import SearchPanel from '../search_panel/search_panel';
import AppFilter from '../app_filter/app_filter';
import EmployersList from '../employers_list/employers_list';
import EmployersAddForm from '../employers_add_form/employers_add_form';
import './app.css';


function App() {
    return (
        <div className="app">
            <AppInfo/>

            <div className="search-panel">
                <SearchPanel/>
                <AppFilter/>
            </div>

            <EmployersList/>
            <EmployersAddForm/>
        </div>
    );
}

export default App;