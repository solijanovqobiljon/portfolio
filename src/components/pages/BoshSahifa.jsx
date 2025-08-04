import React from 'react'
import { useNavigate } from 'react-router-dom'
import '..//pages/BoshSahifa.css'
// import background from '../../assets/bosh-sahifa.png'

const Home = () => {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate('/about')
  }

  return (
    <div className="home-page">
      <div className="banner">
      <h2>Assalomu Aleykum</h2>
      <p>Xush kelibsiz!

Ushbu sayt Muallifning, asosan, yurisprudensiya sohasidagi fikrlari, mualliflik asarlari va topilmalari, shuningdek jamiyatdagi muhim masalalar yuzasidan yondashuvlarini ulashish uchun tashkil etilgan. Bunda saytdagi ma'lumotlar yurisprudensiyaning quyidagi sohalari:

- Fuqarolik huquqining umumiy qoidalari;
- Korporativ huquq;
- Shartnoma huquqi;
- Intellektual mulk huquqi;
- Shartnomadan tashqari asoslardan vujudga keladigan majburiyatlar; 
- Vorislik huquqi; 
- Oila huquqi kabilarga ixtisoslashadi.</p>
      </div>
    
    </div>
  )
}

export default Home
