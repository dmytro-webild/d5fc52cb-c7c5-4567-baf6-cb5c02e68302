"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="largeSmallSizeMediumTitles"
        background="floatingGradient"
        cardStyle="inset"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Bosh Sahifa",
          id: "hero",
        },
        {
          name: "Biz Haqimizda",
          id: "about",
        },
        {
          name: "Xizmatlar",
          id: "features",
        },
        {
          name: "Nega Biz?",
          id: "testimonials",
        },
        {
          name: "Aloqa",
          id: "contact",
        },
      ]}
      brandName="Xususiy Bog‘cha"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "sparkles-gradient",
      }}
      title="Farzandingiz Kelajagi Uchun Ishonchli va Mehribon Bog‘cha"
      description="Farzandingizning ilk qadamlarini xavfsiz, qulay va rivojlantiruvchi muhitda boshlang. Bizning xususiy bog‘chamiz bolalarga nafaqat parvarish, balki bilim, ijod va ijtimoiy rivojlanish imkoniyatini ham taqdim etadi."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/children-having-fun-summer-camp_23-2150326021.jpg",
          alt: "Bolalar o'ynamoqda",
        },
        {
          src: "http://img.b2bpic.net/free-photo/3d-cartoon-background-children_23-2150473334.jpg",
          alt: "O'yinlar",
        },
        {
          src: "http://img.b2bpic.net/free-photo/kids-running-playing-grass-field-outdoors_23-2149614819.jpg",
          alt: "Ta'limiy jarayon",
        },
        {
          src: "http://img.b2bpic.net/free-photo/kids-having-fun-jungle-party_23-2149499045.jpg",
          alt: "Bog'cha bayramlari",
        },
        {
          src: "http://img.b2bpic.net/free-photo/row-happy-kids-doing-squats-together-park-hugging-each-other-looking-away-excitement-kids-party-entertainment-concept_74855-11948.jpg",
          alt: "Parkdagi faol o'yinlar",
        },
      ]}
      buttons={[
        {
          text: "Bog‘cha bilan tanishing",
          href: "#about",
        },
        {
          text: "Bepul konsultatsiya",
          href: "#contact",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Xavfsiz muhit",
        },
        {
          type: "text",
          text: "Sog'lom ovqatlanish",
        },
        {
          type: "text",
          text: "Tajribali tarbiyachilar",
        },
        {
          type: "text",
          text: "Zamonaviy jihozlar",
        },
        {
          type: "text",
          text: "Individual yondashuv",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="Mehr, E’tibor va Sifatli Ta’lim Bir Joyda"
      description="Bizning xususiy bog‘chamiz har bir bolaning xavfsizligi, qulayligi va rivojlanishini birinchi o‘ringa qo‘yadi. Tajribali tarbiyachilarimiz bolalar bilan individual ishlash orqali ularning qobiliyatlarini ochishga yordam beradi. Bog‘chamiz zamonaviy va shinam xonalar bilan jihozlangan bo‘lib, bolalar uchun qulay muhit yaratilgan."
      imageSrc="http://img.b2bpic.net/free-photo/medium-shot-girl-playing-with-ecological-toys_23-2149884407.jpg"
      imageAlt="Bog'cha muhiti"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "1",
          title: "Ingliz Tili",
          tags: [
            "Ta'lim",
            "Interaktiv",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-kids-with-paint_23-2149027480.jpg",
        },
        {
          id: "2",
          title: "Rasm Chizish",
          tags: [
            "Ijodiy",
            "Motorika",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-girl-with-painted-hands-looking-camera_23-2147920404.jpg",
        },
        {
          id: "3",
          title: "Sport To‘garaklari",
          tags: [
            "Faol",
            "Sog'lom",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/parent-childhood-family-parenting-adult_1157-3231.jpg",
        },
        {
          id: "4",
          title: "Musika va Raqs",
          tags: [
            "San'at",
            "Ritm",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/kids-painting-together-as-team_23-2149027423.jpg",
        },
        {
          id: "5",
          title: "Logoped xizmati",
          tags: [
            "Nutq",
            "Rivojlanish",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-kids-working-together_23-2148673124.jpg",
        },
      ]}
      title="Farzandingizning Har Tomonlama Rivojlanishi Uchun"
      description="Bizning xizmatlarimiz bolalarning qiziqishlari va rivojlanish ehtiyojlariga moslashtirilgan."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Dilnoza S.",
          role: "Ona",
          company: "Mijoz",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/content-woman-home-portrait-sofa_1262-2772.jpg",
        },
        {
          id: "2",
          name: "Aziz X.",
          role: "Ota",
          company: "Mijoz",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/mother-playing-with-girls_23-2148526683.jpg",
        },
        {
          id: "3",
          name: "Malika B.",
          role: "Ona",
          company: "Mijoz",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-mother-with-her-little-daughter-autumn-park-having-picnic_1303-17126.jpg",
        },
        {
          id: "4",
          name: "Sarvar M.",
          role: "Ota",
          company: "Mijoz",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/little-children-trick-treating-halloween_53876-40570.jpg",
        },
        {
          id: "5",
          name: "Gulnora R.",
          role: "Ona",
          company: "Mijoz",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/parents-kissing-their-little-daughter_23-2147862365.jpg",
        },
      ]}
      title="Ota-Onalar Ishonchini Oqlaydigan Bog‘cha"
      description="Nega bizni tanlashadi?"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "Bog'cha ish vaqti qanaqa?",
          content: "Dushanba – Shanba: 08:00 – 19:00",
        },
        {
          id: "2",
          title: "Bolalar ovqati qanday?",
          content: "3 mahal sog'lom va muvozanatli ovqat taqdim etiladi.",
        },
        {
          id: "3",
          title: "Xavfsizlik qanday ta'minlanadi?",
          content: "Hudud nazorat ostida, kuzatuv kameralari mavjud.",
        },
      ]}
      title="Ko'p So'raladigan Savollar"
      description="Ota-onalar uchun muhim ma'lumotlar."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Aloqa"
      title="Bog‘cha Bilan Bog‘laning"
      description="Farzandingiz uchun qulay va ishonchli bog‘cha izlayapsizmi? Biz bilan bog‘laning va batafsil ma’lumot oling."
      buttons={[
        {
          text: "Qo'ng'iroq qilish",
          href: "tel:+998000000000",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Xususiy Bog‘cha"
      columns={[
        {
          title: "Sahifalar",
          items: [
            {
              label: "Bosh sahifa",
              href: "#hero",
            },
            {
              label: "Biz haqimizda",
              href: "#about",
            },
          ],
        },
        {
          title: "Aloqa",
          items: [
            {
              label: "Telefon: +998 71 000 00 00",
              href: "tel:+998710000000",
            },
            {
              label: "Toshkent, O'zbekiston",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2026 Xususiy Bog‘cha | Barcha huquqlar himoyalangan."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
