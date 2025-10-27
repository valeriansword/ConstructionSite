'use client';
import { ReactLenis } from 'lenis/react';
import React, { forwardRef } from 'react';

const Component = forwardRef<HTMLElement>((props, ref) => {
  return (
    <ReactLenis root>
      <main className='bg-transparent' ref={ref}>
        <div className='wrapper'>
          <section className='text-white h-screen w-full bg-transparent grid place-content-center sticky top-0 overflow-hidden'>
            {/* Background grid pattern */}
            <div className='absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]'></div>

            {/* Title */}
            <h1 className='text-[16vw] translate-y-20 leading-[100%] uppercase font-semibold text-center bg-gradient-to-r from-gray-400 to-gray-800 bg-clip-text text-transparent transition-all ease-linear'>
              Gallery
            </h1>

            {/* SVG curved divider for open section look */}
            <svg
              className='absolute bottom-0 left-0 right-0 w-full h-32 z-10'
              viewBox='0 0 1440 320'
              preserveAspectRatio='none'
            >
              <path
                fill='white'
                d='M0,160 C480,300 960,20 1440,160 L1440,320 L0,320 Z'
              ></path>
            </svg>
          </section>
        </div>

        {/* Gallery section */}
        <section className='text-white w-full bg-white px-2 relative z-20'>
          <div className='grid grid-cols-12 gap-2'>
            <div className='grid gap-2 col-span-12 md:col-span-4'>
              <figure className='w-full'>
                <img
                  src='https://alacritys.in/wp-content/uploads/2023/11/1.-First-Impressions-Matter_-Choosing-The-Perfect-House-Front-Design.webp'
                  alt=''
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='https://st.hzcdn.com/simgs/pictures/exteriors/s-villa-technoarchitecture-inc-img~f8c17a88085230c2_14-2442-1-88cd5e1.jpg'
                  alt=''
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcMbJXpoOy_exETdIK0twLj7IKbz9Lyh_leA&s'
                  alt=''
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='https://thearchitectsdiary.com/wp-content/uploads/2024/11/indian-traditional-house-3.jpg'
                  alt=''
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='https://www.stonelam.com/wp-content/uploads/2025/07/Best-Exterior-Design-Ideas-for-an-Indian-Home.jpg'
                  alt=''
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
            </div>

            {/* Center sticky column */}
            <div className='sticky top-0 h-screen w-full col-span-12 md:col-span-4 gap-2 grid grid-rows-3'>
              <figure className='w-full h-full'>
                <img
                  src='https://ahouseinthehills.com/wp-content/uploads/2023/08/word-image-89878-1.png'
                  alt=''
                  className='transition-all duration-300 h-full w-full align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full h-full'>
                <img
                  src='https://plus.unsplash.com/premium_photo-1732745286365-7e2b60a9b0b4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW5kaWFuJTIwbW9kZXJuJTIwaG9tZXN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600'
                  alt=''
                  className='transition-all duration-300 h-full w-full align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full h-full'>
                <img
                  src='https://archidiaries.com/wp-content/uploads/2020/11/Kodikara-House_feat_img.jpg'
                  alt=''
                  className='transition-all duration-300 h-full w-full align-bottom object-cover rounded-md'
                />
              </figure>
            </div>

            <div className='grid gap-2 col-span-12 md:col-span-4'>
              <figure className='w-full'>
                <img
                  src='https://imagecdn.99acres.com//microsite/wp-content/blogs.dir/6161/files/2024/08/architectural-styles_modern-minimalism-pic-1_pinterest_Youtube.jpg'
                  alt=''
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='https://www.makemyhouse.com/blogs/wp-content/uploads/2024/05/image-2.png'
                  alt=''
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='https://api.makemyhouse.com/public/Media/rimage/500/completed-project/1716291089_335.jpg?watermark=false'
                  alt=''
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='https://blog.aviratha.in/content/images/2024/10/Traditional-South-Indian-Home-Designs-Embracing-Heritage-and-Culture.jpg'
                  alt=''
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='https://thearchitectsdiary.com/wp-content/uploads/2022/08/IMG_0551.jpg'
                  alt=''
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
            </div>
          </div>
        </section>

        <footer className='group bg-transparent'></footer>
      </main>
    </ReactLenis>
  );
});

Component.displayName = 'Component';
export default Component;
