
import ASB from '../Images/ASB.png'
import Cofe from '../Images/Cofe.png'
import cofe2 from '../Images/cofe2.png'
import cofe3 from '../Images/cofe3.png'
import iceCbg from '../Images/IceCbg.png'
import icef1 from '../Images/iceF1.png'
import icef2 from '../Images/iceF3.png'
import icef3 from '../Images/IceF5.png'

export default function About() {
  return (
    <div className="pt-16 min-h-screen max-w-7xl mx-auto px-6">
      <h1 className="text-3xl md:text-5xl font-script italic text-scoop-red mb-4 text-center">About Us</h1>
      {/* Top banner - drink illustrations strip */}
      <div className="bg-scoop-dark py-14 px-6 text-center"
      style={{
         backgroundImage: `url(${ASB})`,
         backgroundSize: 'cover',
         backgroundPosition: 'center',
         backgroundRepeat: 'no-repeat',
             }}
      >
        
      
        
        {/* Illustrated drinks row */}
        {/* <div className="flex justify-center items-end gap-4 mt-6 flex-wrap">
          
        </div> */}
      </div>

      {/* Intro Section */}
      <div className="w-[100%] px-6 py-16">
       <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
  {/* Left: paragraphs */}
  <div>
    <p className="text-gray-700 leading-relaxed text-xl mb-4">
      <span className="text-scoop-red text-3xl font-script italic font-bold">W</span>
      elcome to our world of flavors, where food and drinks come together to create
      unforgettable experiences. Our website is dedicated to celebrating the art of
      cooking, the joy of eating, and the creativity behind every dish and beverage.
    </p>
    <p className="text-gray-700 leading-relaxed text-xl mb-4">
      We share a wide variety of recipes ranging from comforting home-cooked meals to
      exciting international cuisines. Whether you're a beginner in the kitchen or a
      passionate food lover, you'll find easy-to-follow guides, cooking tips, and
      inspiration to help you create delicious meals.
    </p>

     <p className="text-gray-700 leading-relaxed text-xl mb-3">
      Beyond food, we also explore refreshing drinks from healthy smoothies and classic
      beverages to trendy café-style creations. Our goal is to inspire you to experiment,
      discover new tastes, and enjoy every moment spent in the kitchen or at the table.
    </p>
  </div>

  {/* Right: image + 2 paragraphs below it */}
  <div>
    <div
      className="w-full h-64 md:h-80 rounded-xl overflow-hidden mb-4"
      style={{
        backgroundImage: `url(${Cofe})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    />
   
    <p className="text-gray-700 leading-relaxed text-xl">
      We believe that food is more than just nourishment — it's a way to connect,
      celebrate, and express creativity. Join us as we explore flavors, share ideas, and
      bring people together through food and drinks.
    </p>
  </div>
</div>

      </div>

      {/* Tagline Banner */}
      <div className="relative py-5 px-6 overflow-hidden h-60">
        <div
          className="absolute inset-0 "
          style={{  backgroundImage: `url(${cofe2})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat', }}
        />
        <div
         
        />
        <div className="relative max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <h2 className="text-white text-2xl md:text-3xl font-bold leading-snug">
            Bringing flavors to life one recipe at a time.
          </h2>
          <div
            className="w-full  rounded-xl h-[200px]"
            style={{ backgroundImage: `url(${iceCbg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat', }}
          />
        </div>
      </div>

      {/* Second Intro */}
      <div className="max-w-7xl mx-auto px-6 py-12 ">
        <p className="text-gray-700 leading-relaxed text-lg max-w-3xl ">
          <span className="text-scoop-red text-3xl font-script italic font-bold">W</span>
          elcome to our food and drinks page, where we share delicious recipes, refreshing
          beverages, and simple cooking tips for everyone. Our goal is to make cooking easy, fun,
          and inspiring — whether you're preparing everyday meals or trying something new.
          Discover flavors, create dishes, and enjoy every bite with us.
        </p>
      </div>

      {/* Photo Strips */}
      <div className=" mx-auto px-6 mb-4 max-w-7xl">
        <div
          className="w-full h-[200px] rounded-xl"
          style={{ backgroundImage: `url(${cofe3})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',}}
        />
      </div>
      <div className="max-w-7xl mx-auto px-6 mb-12">
  <div className="grid grid-cols-3 gap-2 h-48">
    {[icef1, icef2, icef3].map((img, i) => (
      <div
        key={i}
        className="rounded-xl"
        style={{
          backgroundImage: `url(${img})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
    ))}
  </div>
</div>

      {/* Business Profile */}
      <div  id="business-profile" className="bg-white border-t border-gray-200 py-12 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl font-bold text-scoop-dark mb-5">Business Profile</h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex gap-3">
                <span className="font-semibold min-w-[80px]">Name</span>
                <span>Scoop Bar</span>
              </li>
              <li className="flex gap-3">
                <span className="font-semibold min-w-[80px]">Phone</span>
                <span>#09454603066</span>
              </li>
              <li className="flex gap-3">
                <span className="font-semibold min-w-[80px]">Address</span>
                <span>Guno Mendoza St, Gingoog City, Misamis Oriental</span>
              </li>
              <li className="flex gap-3">
                <span className="font-semibold min-w-[80px]">Serves</span>
                <span>Milkteas, refreshments with ice cream, fresh fruits and snack</span>
              </li>
            </ul>
          </div>
         {/* Map - Real Location */}
<div className="w-full h-48 rounded-xl overflow-hidden border border-gray-200">
  <iframe
    title="Scoop Bar Map"
    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d985.6418959522265!2d125.09805549059907!3d8.826629581397626!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33002f76e9f82d4b%3A0xd86e0669d8d41f8e!2sScoop%20Bar!5e0!3m2!1sen!2sph!4v1777818817117!5m2!1sen!2sph"
    width="100%"
    height="100%"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  />
</div>
        </div>
      </div>
    </div>
  )
}
