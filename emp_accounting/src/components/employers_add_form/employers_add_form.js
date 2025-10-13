import './employers_add_form.css';

const EmployersAddForm = () => {
    return (
        <div className="app-add-form">
            <h3>Добавьте нового сотрдника</h3>
            <form
                className="add-form d-flex">
                <input type="text"
                    className="form-control new-post-label"
                    placeholder="Как его зовут?" />
                <input type="text"
                    className="form-control new-post-label"
                    placeholder="З/П в $" />
                <button type="submit"
                        className="btn btn-outline-lihgt">Добавить</button>
            </form>
        </div>            
    )
}

export default EmployersAddForm;