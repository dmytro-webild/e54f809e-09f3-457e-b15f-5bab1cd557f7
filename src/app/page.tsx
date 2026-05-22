"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="mediumLargeSizeMediumTitles"
        background="aurora"
        cardStyle="subtle-shadow"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Shop",
          id: "#products",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="EMDJ"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="EMDJ – Wear Your Pain"
      description="Exclusive underground designs for the bold."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-woman-posing-night-with-flash_23-2150204460.jpg?_wi=1",
          imageAlt: "streetwear hoodie black",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-girl-posing-outdoors_23-2148499586.jpg?_wi=1",
          imageAlt: "baggy jeans streetwear",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-orange-sweatshirt-poses-roof-building-city-center_1153-4958.jpg?_wi=1",
          imageAlt: "tracksuit urban streetwear",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-beautiful-black-woman-smiling-hipster-model-white-jeans-clothes-sexy-carefree-female-posing-street-background-cheerful-happy-near-wall-sunset_158538-26826.jpg",
          imageAlt: "streetwear graphic tee",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-using-smartphone-with-pop-socket_52683-107791.jpg",
          imageAlt: "streetwear accessories",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-latino-handsome-guy-wearing-hood-his-blank-grey-sweater-looking-weirdly-isolated-white_346278-1058.jpg",
          imageAlt: "streetwear hoodie",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-slim-sexy-girl-jeans-jacket-flannel-shirt-leani_613910-8770.jpg",
          imageAlt: "baggy style denim",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-standing-outdoors_23-2148799668.jpg",
          imageAlt: "tracksuit set urban",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-hipster-modelunshaven-african-man-dressed-white-summer-tshirtfashion-male-with-dreadlocks-hairstyle-posing-streetlooking-smartphone-screen-using-cellphone-apps_158538-20859.jpg",
          imageAlt: "graphic tee streetwear",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-african-american-woman-printed-tshirt-posed-indoor-steel-stairs_627829-2160.jpg",
          imageAlt: "fashion detail urban",
        },
      ]}
      buttons={[
        {
          text: "Shop Now",
          href: "#products",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/low-angle-man-with-afro-dreadlocks-posing_23-2149462081.jpg",
          alt: "Low angle man with afro dreadlocks posing",
        },
        {
          src: "http://img.b2bpic.net/free-photo/full-shot-woman-posing-outdoors_23-2148950601.jpg",
          alt: "Full shot woman posing outdoors",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-wearing-trucker-hat_23-2149432328.jpg",
          alt: "Young woman wearing trucker hat",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-middle-aged-woman-hat-with-short-haircut-center-big-city-close-up-portrait-soft-backlight_1321-2729.jpg",
          alt: "Beautiful middle-aged woman in a hat with a short haircut in the center of a big city. Close-up portrait, soft backlight.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/caucasian-punk-female-with-attitude-outdoors_23-2149111015.jpg",
          alt: "Caucasian punk female with attitude outdoors",
        },
      ]}
      avatarText="Join 5k+ underground trendsetters"
      marqueeItems={[
        {
          type: "text",
          text: "LIMITED EDITION",
        },
        {
          type: "text",
          text: "STREETWEAR LUXURY",
        },
        {
          type: "text",
          text: "BEYOND THE NORM",
        },
        {
          type: "text",
          text: "RAW DESIGN",
        },
        {
          type: "text",
          text: "EMDJ EXCLUSIVE",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNine
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Hoodies",
          description: "Oversized fit, heavy fabric.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/young-lady-holding-hands-head-oversized-hoodie-pants-looking-tired-front-view_176474-58554.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/abstract-black-design-cotton-textile_23-2147921562.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-woman-posing-night-with-flash_23-2150204460.jpg?_wi=2",
          imageAlt: "hoodie streetwear pink",
        },
        {
          title: "Tracksuits",
          description: "Street comfort redefined.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/portrait-male-athlete-black-hoodie-walking-near-staircase_23-2148124113.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-being-creative_23-2148754130.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-girl-posing-outdoors_23-2148499586.jpg?_wi=2",
          imageAlt: "hoodie streetwear pink",
        },
        {
          title: "Baggy Jeans",
          description: "The foundation of the look.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/stylish-hipster-arab-man-guy-sunglasses-posed-outdoor-street-sunset-against-gray-wall_627829-2738.jpg",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/young-woman-with-skateboard_23-2148937849.jpg",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-orange-sweatshirt-poses-roof-building-city-center_1153-4958.jpg?_wi=2",
          imageAlt: "hoodie streetwear pink",
        },
      ]}
      showStepNumbers={false}
      title="Featured Collection"
      description="Raw, edgy, authentic."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Black Hoodie",
          price: "€89",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-blonde-woman-white-hoodie-blue-jeans-posing-gray-background_89887-986.jpg",
        },
        {
          id: "p2",
          name: "Orbit Tee",
          price: "€45",
          imageSrc: "http://img.b2bpic.net/free-photo/blue-shirt-label-symbolizes-luxury-fashion-industry-generated-by-ai_188544-42226.jpg",
        },
        {
          id: "p3",
          name: "Baggy Denim",
          price: "€120",
          imageSrc: "http://img.b2bpic.net/free-photo/denim-clothes-hanging-close-up_23-2148237585.jpg",
        },
        {
          id: "p4",
          name: "Pink Trackset",
          price: "€150",
          imageSrc: "http://img.b2bpic.net/free-photo/laughing-dancing-black-blonde-woman_633478-1450.jpg",
        },
        {
          id: "p5",
          name: "EMDJ Shorts",
          price: "€55",
          imageSrc: "http://img.b2bpic.net/free-photo/young-stylish-hipster-man-walking-playing-with-dog-tropical-beach_285396-1145.jpg",
        },
        {
          id: "p6",
          name: "Beanie Orbit",
          price: "€30",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-traveler-women-s-outfit-accessories_1357-91.jpg",
        },
      ]}
      title="Shop Current Drops"
      description="Limited availability."
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="default"
      useInvertedBackground={false}
      title="About EMDJ"
      description="EMDJ steht für Emotionen, Schmerz, Fashion und Selbstbewusstsein. Wir schaffen Kleidung für die, die nicht in die Norm passen."
      bulletPoints={[
        {
          title: "Authentisch",
          description: "Echte Street-Kultur.",
        },
        {
          title: "Handmade",
          description: "Premium Textilqualität.",
        },
        {
          title: "Unikat",
          description: "Limitiert.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/side-view-emo-girl-spending-time-indoors_23-2149645107.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Alex K.",
          handle: "@alex",
          testimonial: "Quality is unmatched. Absolute fire.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-looking-aside-using-phone-listening-music_171337-7367.jpg",
        },
        {
          id: "2",
          name: "Maria L.",
          handle: "@maria",
          testimonial: "Fits perfect. Love the baggy vibe.",
          imageSrc: "http://img.b2bpic.net/free-photo/girl-holding-skateboard-leaning-concrete-wall_23-2147654977.jpg",
        },
        {
          id: "3",
          name: "John D.",
          handle: "@jd",
          testimonial: "EMDJ always brings the heat.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-black-man-posing-70s_23-2149415734.jpg",
        },
        {
          id: "4",
          name: "Sara B.",
          handle: "@sara",
          testimonial: "The best streetwear brand out now.",
          imageSrc: "http://img.b2bpic.net/free-photo/focused-man-warming-up-railing_23-2148375988.jpg",
        },
        {
          id: "5",
          name: "Mark V.",
          handle: "@mark",
          testimonial: "Fast shipping, premium feel.",
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-hipster-arab-man-guy-posed-outdoor-street-style-rap-singer_627829-2776.jpg",
        },
      ]}
      title="Community Voices"
      description="Feedback from the Underground."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "Size Guide",
          content: "Check our size chart on every product.",
        },
        {
          id: "2",
          title: "Shipping",
          content: "Worldwide shipping available.",
        },
        {
          id: "3",
          title: "Return Policy",
          content: "14 days money back guarantee.",
        },
      ]}
      sideTitle="Questions?"
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Connect"
      title="Drop a message"
      description="Interested in collabs or wholesale? Talk to us."
      buttons={[
        {
          text: "Contact Us",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Community",
          items: [
            {
              label: "Instagram",
              href: "#",
            },
            {
              label: "TikTok",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Support Center",
              href: "#",
            },
            {
              label: "Legal",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 EMDJ. All rights reserved."
      bottomRightText="Built by Underground"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
