// "use client"
// import PageLoadLoader from "@/components/PageLoadLoader";
// import Image from "next/image";
// import { useEffect, useState } from "react";

// const Section = ({ id, title, children }) => (
// 	<section id={id} className="py-10 px-2 max-w-4xl mx-auto">
// 		<h2 className="text-3xl font-semibold text-center mb-5">{title}</h2>
// 		{children}
// 	</section>
// );

// const HeroSection = () => (
// 	<section className="relative h-[500px] flex items-center justify-center bg-cover bg-center" 
// 	  style={{ backgroundImage: "url('/landing_page_images/catering.jpg')" }}>
	  
// 	  <div className="absolute inset-0 bg-black bg-opacity-50"></div>
	  
// 	  <div className="relative text-center text-white px-6">
// 		<h1 className="text-4xl font-bold md:text-6xl">Delicious Catering for Every Occasion</h1>
// 		<p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
// 		  Elevate your events with our top-tier caterers. Unforgettable flavors, impeccable services.
// 		</p>
// 	  </div>
// 	</section>
// );

// const About = () => (
// 	<Section id="about" title="About Us">
// 		<p className="text-lg text-center">
// 			We connect you with top-tier caterers, offering a seamless platform where professionals showcase their services, menus, and specialties. Whether you're planning a wedding, corporate event, or private gathering, explore a diverse range of catering options tailored to your needs. Our platform simplifies the booking process, ensuring you find the perfect caterer with ease. From gourmet cuisine to exceptional service, discover and compare the best in the industry—all in one place. Elevate your event with the right catering partner today!	
// 		</p>
// 	</Section>
// );


// const Service = ({ title, image }) => (
// 	<div
// 		className="relative p-4 rounded-lg bg-cover bg-center h-40 min-w-[300px] flex items-center justify-center text-white text-xl font-bold shadow-[0px_10px_20px_5px_#e5e5fe]"
// 		style={{ backgroundImage: `url(/landing_page_images${image})` }}
// 	>
// 		<div className="absolute inset-0 bg-black/50 rounded-lg"></div>
// 		<span className="relative z-10">{title}</span>
// 	</div>
// );

// const Services = () => {
// 	const serviceList = [
// 		{ title: "Wedding Catering", image: "/wedding-catering.jpg" },
// 		{ title: "Corporate Events", image: "/corporate-events.webp" },
// 		{ title: "Private Parties", image: "/private-parties.jpg" },
// 		{ title: "Seasonal Parties", image: "/seasonal-party.jpg" },
// 		{ title: "Birthday Parties", image: "/birthday-party.jpg" },
// 	];


// 	return (
// 		<Section id="services" title="Our Caterers Services">
// 			<div className="flex flex-row flex-wrap gap-7 justify-center">
// 				{serviceList.map((service, index) => (
// 					<Service key={index} title={service.title} image={service.image} />
// 				))}
// 			</div>
// 		</Section>
// 	);
// };



// export default function Home() {
// 	const [loading, setLoading] = useState(true);

// 	useEffect(() => {
//         document.title = "HomePage"; // Set the title dynamically
// 		setLoading(false);
//     }, []);

// 	return loading ? 
// 		(
// 			<PageLoadLoader/>
// 		)
// 		:
// 		(
// 			<div className='flex flex-1 flex-col min-h-screen mt-[-74px]'>
// 				<main>
// 					<HeroSection/>
// 					<About />
// 					<Services />
// 				</main>
// 			</div>
// 		);
// }


"use client";
import PageLoadLoader from "@/components/PageLoadLoader";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

const Section = ({ id, title, children }) => {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.3,
    });

    return (
        <section
            ref={ref}
            id={id}
            className={`py-10 px-2 max-w-4xl mx-auto ${
                inView ? "animate-fade-in" : "opacity-0 translate-y-10"
            } transition-all duration-700`}
        >
            <h2 className="text-3xl font-semibold text-center mb-5">{title}</h2>
            {children}
        </section>
    );
};

const HeroSection = () => (
    <section
        className="relative h-[500px] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('/landing_page_images/catering.jpg')" }}
    >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative text-center text-white px-6">
            <h1 className="text-4xl font-bold md:text-6xl animate-slide-down animate-delay-100">
                Delicious Catering for Every Occasion
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto animate-fade-in animate-delay-500">
                Elevate your events with our top-tier caterers. Unforgettable flavors, impeccable
                services.
            </p>
        </div>
    </section>
);

const About = () => {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.3,
    });

    return (
        <Section id="about" title="About Us">
            <p
                ref={ref}
                className={`text-lg text-center ${
                    inView ? "animate-fade-in animate-delay-300" : "opacity-0"
                } transition-opacity duration-700`}
            >
                We connect you with top-tier caterers, offering a seamless platform where professionals
                showcase their services, menus, and specialties. Whether you're planning a wedding,
                corporate event, or private gathering, explore a diverse range of catering options
                tailored to your needs. Our platform simplifies the booking process, ensuring you find
                the perfect caterer with ease. From gourmet cuisine to exceptional service, discover
                and compare the best in the industry—all in one place. Elevate your event with the
                right catering partner today!
            </p>
        </Section>
    );
};

const Service = ({ title, image }) => {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.5,
    });

    return (
        <div
            ref={ref}
            className={`relative p-4 rounded-lg bg-cover bg-center h-40 min-w-[300px] flex items-center justify-center text-white text-xl font-bold shadow-[0px_10px_20px_5px_#e5e5fe] ${
                inView ? "animate-slide-up" : "opacity-0 translate-y-10"
            } transition-all duration-700`}
            style={{ backgroundImage: `url(/landing_page_images${image})` }}
        >
            <div className="absolute inset-0 bg-black/50 rounded-lg"></div>
            <span className="relative z-10">{title}</span>
        </div>
    );
};

const Services = () => {
    const serviceList = [
        { title: "Wedding Catering", image: "/wedding-catering.jpg" },
        { title: "Corporate Events", image: "/corporate-events.webp" },
        { title: "Private Parties", image: "/private-parties.jpg" },
        { title: "Seasonal Parties", image: "/seasonal-party.jpg" },
        { title: "Birthday Parties", image: "/birthday-party.jpg" },
    ];

    return (
        <Section id="services" title="Our Caterers Services">
            <div className="flex flex-row flex-wrap gap-7 justify-center">
                {serviceList.map((service, index) => (
                    <Service key={index} title={service.title} image={service.image} />
                ))}
            </div>
        </Section>
    );
};

export default function Home() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        document.title = "HomePage"; // Set the title dynamically
        setLoading(false);
    }, []);

    return loading ? (
        <PageLoadLoader />
    ) : (
        <div className="flex flex-1 flex-col min-h-screen mt-[-74px]">
            <main>
                <HeroSection />
                <About />
                <Services />
            </main>
        </div>
    );
}