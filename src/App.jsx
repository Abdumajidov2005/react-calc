import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [value, setValue] = useState("0")

  const isOperator = (char) => ["+", "-", "*", "/"].includes(char)

  const handleClick = (val) => {
    setValue(prev => {
      if (prev === "Error") return val

      // agar 0 bo‘lsa va yana 0 bosilsa → o‘zgarmaydi
      if (prev === "0" && val === "0") return "0"

      // agar 0 bo‘lsa va boshqa raqam bosilsa → almashtiriladi
      if (prev === "0" && !isOperator(val)) return val

      const last = prev.slice(-1)

      // operator ketma-ket bo‘lmasin
      if (isOperator(last) && isOperator(val)) {
        return prev.slice(0, -1) + val
      }

      return prev + val
    })
  }

  const calculate = () => {
    try {
      let exp = value

      if (isOperator(exp.slice(-1))) {
        exp = exp.slice(0, -1)
      }

      if (exp.includes("/0")) {
        setValue("Error")
        return
      }

      setValue(eval(exp).toString())
    } catch {
      setValue("Error")
    }
  }

  const clear = () => setValue("0")

  const backspace = () => {
    setValue(prev => prev.length === 1 ? "0" : prev.slice(0, -1))
  }

  // keyboard support
  useEffect(() => {
    const handleKey = (e) => {
      if (!isNaN(e.key)) handleClick(e.key)
      if (["+", "-", "*", "/"].includes(e.key)) handleClick(e.key)
      if (e.key === "Enter") calculate()
      if (e.key === "Backspace") backspace()
    }

    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [])

  return (
    <div className='calc_block'>
      <div className="calc_input">
        <input type="text" value={value} readOnly />
      </div>

      <div className='calc_btns'>
        <div className="calc_btn" onClick={backspace}>⌫</div>
        <div className="calc_btn clear" onClick={clear}>C</div>
        <div className="calc_btn operator" onClick={() => handleClick("/")}>/</div>
        <div className="calc_btn operator" onClick={() => handleClick("*")}>*</div>

        <div className="calc_btn" onClick={() => handleClick("7")}>7</div>
        <div className="calc_btn" onClick={() => handleClick("8")}>8</div>
        <div className="calc_btn" onClick={() => handleClick("9")}>9</div>
        <div className="calc_btn operator" onClick={() => handleClick("-")}>-</div>

        <div className="calc_btn" onClick={() => handleClick("4")}>4</div>
        <div className="calc_btn" onClick={() => handleClick("5")}>5</div>
        <div className="calc_btn" onClick={() => handleClick("6")}>6</div>
        <div className="calc_btn operator" onClick={() => handleClick("+")}>+</div>

        <div className="calc_btn" onClick={() => handleClick("1")}>1</div>
        <div className="calc_btn" onClick={() => handleClick("2")}>2</div>
        <div className="calc_btn" onClick={() => handleClick("3")}>3</div>
        <div className="calc_btn equal" onClick={calculate}>=</div>

        <div className="calc_btn zero" onClick={() => handleClick("0")}>0</div>
      </div>
    </div>
  )
}

export default App