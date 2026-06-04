import { useState } from 'react'
import logo from '../src/assets/headerLogo.png'
import teacherImg from '../src/assets/teacher_azam.jpg' 
import './App.css'

function App() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [activeVideo, setActiveVideo] = useState(null)

  const reviews = [
    { id: 1, name: "Ulug'bek", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500" },
    { id: 2, name: "Nabijon", videoUrl: "https://www.youtube.com/embed/jNQXAC9IVRw", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500" },
    { id: 3, name: "Shaxruza", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500" },
    { id: 4, name: "Diyorbek", videoUrl: "https://www.youtube.com/embed/jNQXAC9IVRw", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500" }
  ]

  const results = [
    { id: 1, studentName: "DONIYOROV NAZIRBEK", certImage: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=500" },
    { id: 2, studentName: "SALOKHOV JAKHONGIR", certImage: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=500" },
    { id: 3, studentName: "MIRZAEV ERALI", certImage: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=500" },
    { id: 4, studentName: "KOBULOV ABU BAKR", certImage: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=500" }
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Muvaffaqiyatli ro'yxatdan o'tdingiz: ${name}`)
    setName('')
    setPhone('')
  }

  return (
    <div className='bg-[#04A4FF] min-h-screen pb-20'>
      
      {/* 1. NAVBAR QISMI:
        'sticky top-4' va 'z-50' ota nav elementiga berildi.
        Kapsula shakli buzilmasligi uchun unga 'max-w-6xl mx-auto px-5' qo'shildi.
      */}
      <nav className='sticky top-4 z-50 max-w-6xl mx-auto px-5'>
        <div className='bg-white rounded-full flex items-center justify-between px-8 py-4 shadow-lg border border-gray-100'>
          {/* Logo */}
          <img src={logo} alt="Logo" className='h-12 object-contain'/>
          
          {/* Linklar */}
          <div className='hidden md:flex items-center gap-8 font-bold text-[#28004D]'>
            <a href="#" className='hover:text-[#04A4FF] transition'>Maktab haqida</a>
            <a href="#" className='hover:text-[#04A4FF] transition'>Tariflar</a>
            <a href="#" className='hover:text-[#04A4FF] transition'>Aloqa</a>
            <a href="#" className='hover:text-[#04A4FF] transition'>Natijalar</a>
          </div>
          
          {/* Tugma */}
          <button className='bg-[#04A4FF] text-white font-bold px-6 py-3 rounded-full hover:bg-blue-600 active:scale-95 transition'>
            Student App
          </button>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <div className='max-w-6xl mx-auto px-5 mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center'>
        {/* Chap tomon: Matnlar va Forma */}
        <div>
          <h1 className='text-5xl md:text-6xl font-extrabold text-white'>General English</h1>
          <p className='text-white font-bold text-xl mt-4 max-w-md'>
            Ingliz tilini zamonaviy metodlar yordamida tez va samarali o'rganing
          </p>

          {/* Oq forma */}
          <form onSubmit={handleSubmit} className='bg-white rounded-3xl p-6 shadow-xl mt-8 max-w-md flex flex-col gap-4'>
            <div className='flex flex-col gap-1'>
              <label className='text-[#28004D] font-bold'>Ismingiz va Familiyangiz</label>
              <input 
                type="text" 
                placeholder="Ismingiz va Familiyangiz"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className='border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-[#04A4FF]'
                required
              />
            </div>

            <div className='flex flex-col gap-1'>
              <label className='text-[#28004D] font-bold'>Telefon raqamingiz</label>
              <div className='flex border border-gray-300 rounded-xl overflow-hidden focus-within:border-[#04A4FF]'>
                <div className='bg-gray-100 px-4 flex items-center gap-1 font-bold text-gray-700'>
                  <span>🇺🇿</span>
                  <span>+998</span>
                </div>
                <input 
                  type="tel" 
                  placeholder="90 123 45 67"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className='w-full px-4 py-3 outline-none font-bold'
                  maxLength={9}
                  required
                />
              </div>
            </div>

            <button type="submit" className='bg-[#22C55E] text-white font-bold py-4 rounded-xl text-xl hover:bg-green-600 transition'>
              Ro'yxatdan o'tish
            </button>
          </form>
        </div>

        {/* O'ng tomon: Rasm */}
        <div className='flex justify-center items-end'>
          <div className='overflow-hidden rounded-b-[200px] max-w-sm w-full'>
            <img src={teacherImg} alt="Teacher" className='w-full h-auto object-contain' />
          </div>
        </div>
      </div>

      {/* 3. O'QUVCHILARNING FIKRLARI */}
      <div className='bg-white mt-20 py-12 rounded-[2.5rem]'>
        <div className='max-w-6xl mx-auto px-5'>
          <h2 className='text-3xl md:text-4xl font-extrabold text-[#28004D] text-center mb-8'>
            O'quvchilarning fikrlari
          </h2>

          <div className='flex gap-6 overflow-x-auto pb-4'>
            {reviews.map((student) => (
              <div 
                key={student.id}
                onClick={() => setActiveVideo(student.videoUrl)}
                className='min-w-[250px] bg-gray-100 rounded-[2rem] overflow-hidden relative cursor-pointer shadow-md flex-shrink-0'
              >
                <img src={student.image} alt={student.name} className='w-full h-[350px] object-cover' />
                <div className='absolute inset-0 flex items-center justify-center bg-black/20'>
                  <div className='w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg'>
                    <div className='w-0 h-0 border-y-[8px] border-y-transparent border-l-[14px] border-l-[#04A4FF] ml-1'></div>
                  </div>
                </div>
                <div className='absolute bottom-4 left-0 right-0 flex justify-center'>
                  <span className='bg-white text-[#28004D] font-bold px-6 py-2 rounded-full shadow'>
                    {student.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. O'QUVCHILARIMIZNING NATIJALARI */}
      <div className='bg-gray-50 py-12 rounded-[2.5rem] mt-8'>
        <div className='max-w-6xl mx-auto px-5'>
          <h2 className='text-3xl md:text-4xl font-extrabold text-[#28004D] text-center mb-8'>
            O'quvchilarimizning natijalari 💣
          </h2>

          <div className='flex gap-6 overflow-x-auto pb-4'>
            {results.map((item) => (
              <div 
                key={item.id}
                className='min-w-[260px] bg-white rounded-2xl p-4 shadow border border-gray-100 flex-shrink-0 flex flex-col gap-4'
              >
                <img src={item.certImage} alt="Certificate" className='w-full h-[200px] object-cover rounded-xl' />
                <div className='bg-white border border-gray-200 text-[#28004D] font-bold py-2 rounded-full text-center text-sm px-2 truncate'>
                  {item.studentName}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5. VIDEO MODAL */}
      {activeVideo && (
        <div className='fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4'>
          <div className='bg-white rounded-2xl p-2 max-w-2xl w-full relative'>
            <button 
              onClick={() => setActiveVideo(null)}
              className='absolute -top-10 right-0 text-white font-bold bg-black/40 px-3 py-1 rounded-full'
            >
              Yopish ✕
            </button>
            <div className='aspect-video w-full rounded-xl overflow-hidden bg-black'>
              <iframe
                className='w-full h-full'
                src={activeVideo}
                title="Video player"
                frameBorder="0"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default App