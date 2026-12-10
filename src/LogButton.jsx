function LogButton({ children }) {
    return (
        <button onClick={(e) => {
            console.log('Кнопка была нажата')
        }}>
            {children}
        </button>
    )
}

export default LogButton