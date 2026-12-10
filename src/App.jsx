import LogButton from './LogButton'
import CustomButton from './CustomButton'

import './App.css'

function App() {
  return (
    <>
      <LogButton>
        Нажми Меня
      </LogButton>

      <CustomButton
        label="Сохранить"
        onPress={() => console.log('Сохраняем...')}
      />
    </>
  )
}

export default App
