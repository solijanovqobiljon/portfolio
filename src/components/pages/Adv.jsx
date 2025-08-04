import React from 'react'
import '..//pages/Adv.css'
import rasm from '../../assets/bratan.png'
const About = () => {
  return (
    <div className="about-page">
      <div className="banner-B">
      <img id='brat' src={rasm} alt="" />
      <div className="text-part">
        <div className="name">Azimjon Ibrohimov </div>
        <div className="A">Advokat</div>
        <div className="B">3 yillik tajriba</div>
        <a href="M">Ma'lumot </a>
        <div className="B">Toshkent davlat yuridik universiteti Fuqarolik huquqi kafedrasi o’qituvchisi, “GESTOR-LEX” advokatlik byurosi advokati.</div>
        <div className="AA">Mutaxassislik: </div>
        <div className="B">Korporativ huquq, Shartnoma huquqi, mulk huquqi, meros huquqi, zarar yetkazishdan majburiyatlar, intellektual mulk huquqi</div>
        <div id='MM'>Narx ma'lumotlari  </div>
        <div className="B">1 000 000 so'm</div>
        <div className="B">Ish mazmuniga qarab kelishiladi </div>
        <div className="A">Bilgan tillari  </div>
        <div className="B">O'zbek tili Rus tili </div>

      </div>
            </div>
    </div>
  )
}

export default About
