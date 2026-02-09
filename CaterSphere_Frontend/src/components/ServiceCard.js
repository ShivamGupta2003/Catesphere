import { Card, CardContent, Typography } from "@mui/material";
import Link from "next/link";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";


export default function ServiceCard({ service }) {
    const images = service.images.length > 0 ? service.images : ["/no-image.png"];

    return (
        <Card 
            style={{ boxShadow: "0px 10px 20px 5px #e5e5fe" }}
            className="w-[320px] flex flex-col h-[385px]">
            {/* Image Carousel (No Full Page Issue) */}
            <div className="relative w-full h-48">
                <Carousel 
                    showThumbs={false} 
                    infiniteLoop 
                    autoPlay 
                    showArrows={false} 
                    showStatus={false}
                    interval={3000}
                    transitionTime={500}
                    className="rounded-t-xl"
                >
                    {images.map((img, index) => (
                        <div key={index} className="w-full h-48">
                            <img 
                                src={img} 
                                alt={`Service Image ${index + 1}`} 
                                className="w-full h-full object-cover rounded-t-xl"
                            />
                        </div>
                    ))}
                </Carousel>
            </div>

            {/* Service Details */}
            <Link href={`/catering/${service.id}`} className="flex flex-1">
                <CardContent className="flex flex-1 flex-col justify-evenly">
                <Typography 
                    style={{color : "#101a42", fontWeight: 'bold'}}
                    variant="h6" 
                    className="block w-[300px] truncate"
                >
                    {service.event_type}
                </Typography>
                    <Typography variant="body2" color="textSecondary">
                        {service.business_name}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                        Price: {service.price_range}
                    </Typography>

                    {/* Address List */}
                    {service.addresses.length > 0 && (
                        <div className="mt-2">
                            <Typography style={{fontWeight:600}} variant="body2">Locations Available:</Typography>
                            <ul className="list-disc pl-4 text-sm text-gray-600">
                            {service.addresses.slice(0, 2).map((address, index) => (
                                <li key={index} className="text-sm text-gray-600">
                                    {address.address_line_2 ? `${address.address_line_2}, ` : ""}{address.city || "Unknown City"}
                                </li>
                            ))}

                            {/* Show '...' if more than 2 addresses exist */}
                            {service.addresses.length > 2 && <li className="text-sm text-gray-600">...</li>}
                            </ul>
                        </div>
                    )}
                </CardContent>
            </Link>
        </Card>
    );
}
