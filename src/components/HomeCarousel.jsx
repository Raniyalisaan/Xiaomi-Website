import { Carousel, Image } from "react-bootstrap";

function HomeCarousel(){
  return(

    <Carousel>
      <Carousel.Item>
        <Image src="/carousels/slide-1.png" alt="slide"/>
      </Carousel.Item>

      <Carousel.Item>
        <Image src="/carousels/slide-2.png" alt="slide"/>
      </Carousel.Item>

      <Carousel.Item>
        <Image src="/carousels/slide-3.png" alt="slide"/>
      </Carousel.Item>
      <Carousel.Item>
        <Image src="/carousels/slide-4.png" alt="slide"/>
      </Carousel.Item>

      <Carousel.Item>
        <Image src="/carousels/slide-5.png" alt="slide"/>
      </Carousel.Item>

      <Carousel.Item>
        <Image src="/carousels/slide-6.png" alt="slide"/>
      </Carousel.Item>
      
    </Carousel>

  );
}


export default HomeCarousel;