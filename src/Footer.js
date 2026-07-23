
import "remixicon/fonts/remixicon.css";

function Footer(){


 const companyLinks = [
  "About Us",
  "Swiggy Corporate",
  "Careers",
  "Team",
  "Swiggy One",
  "Swiggy Instamart",
  "Swiggy Dineout",
  "Minis",
  "Pyng",
];

const contactLinks = [
  "Help & Support",
  "Partner With Us",
  "Ride With Us",
];

const legalLinks = [
  "Terms & Conditions",
  "Cookie Policy",
  "Privacy Policy",
];

const cities = [
  "Bangalore",
  "Gurgaon",
  "Hyderabad",
  "Delhi",
  "Mumbai",
  "Pune",
];

const lifeAtSwiggy = [
  "Explore With Swiggy",
  "Swiggy News",
  "Snackables",
];


 return (
    <>
    <footer className="bg-[#F0F0F5] py-16 px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-5 gap-16">

        {/* Logo Section */}
        <div>
          <div className="flex items-center gap-3">
            <img
              src="https://media-assets.swiggy.com/portal/testing/seo-home/Group.svg"
              alt="swiggy"
              className="h-12"
            />
            {/* <h1 className="text-4xl font-bold text-[#fc8019]">
              Swiggy
            </h1> */}
          </div>

          <p className="mt-4 text-gray-600 text-lg">
            © 2025 Swiggy Limited
          </p>
        </div>

        {/* Company */}
        <div>
          <h3 className="font-bold text-2xl mb-6">
            Company
          </h3>

          <div className="space-y-4">
            {companyLinks.map((item, index) => (
              <p
                key={index}
                className="text-gray-600 text-lg cursor-pointer"
              >
                {item}
              </p>
            ))}
          </div>
        </div>

        {/* Contact + Legal */}
        <div>
          <h3 className="font-bold text-2xl mb-6">
            Contact us
          </h3>

          <div className="space-y-4">
            {contactLinks.map((item, index) => (
              <p
                key={index}
                className="text-gray-600 text-lg cursor-pointer"
              >
                {item}
              </p>
            ))}
          </div>

          <h3 className="font-bold text-2xl mt-12 mb-6">
            Legal
          </h3>

          <div className="space-y-4">
            {legalLinks.map((item, index) => (
              <p
                key={index}
                className="text-gray-600 text-lg cursor-pointer"
              >
                {item}
              </p>
            ))}
          </div>
        </div>

        {/* Cities */}
        <div>
          <h3 className="font-bold text-2xl mb-6">
            Available in:
          </h3>

          <div className="space-y-4">
            {cities.map((city, index) => (
              <p
                key={index}
                className="text-gray-600 text-lg cursor-pointer"
              >
                {city}
              </p>
            ))}
          </div>

          <select className="mt-6 border border-gray-300 rounded-xl px-4 py-2 text-gray-600">
            <option>685 cities</option>
          </select>
        </div>

        {/* Life At Swiggy */}
        <div>
          <h3 className="font-bold text-2xl mb-6">
            Life at Swiggy
          </h3>

          <div className="space-y-4">
            {lifeAtSwiggy.map((item, index) => (
              <p
                key={index}
                className="text-gray-600 text-lg cursor-pointer"
              >
                {item}
              </p>
            ))}
          </div>

          <h3 className="font-bold text-2xl mt-16 mb-6">
            Social Links
          </h3>

          <div className="flex gap-5 text-3xl">
            <i className="ri-linkedin-box-fill"></i>
            <i className="ri-instagram-line"></i>
            <i className="ri-facebook-fill"></i>
            <i className="ri-pinterest-fill"></i>
            <i className="ri-twitter-x-line"></i>
          </div>
        </div>

      </div>
    </footer>


        </>
    )
}

export default Footer;