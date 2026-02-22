export default function Gallery() {
  const images = [
    {
      src: '/FD176BDA-B492-40F3-9E2B-C1EF84E785EF_pub_th.jpg',
      label: 'Cargo Space',
      span: 'col-span-2 row-span-2',
    },
    {
      src: '/1F73C1C0-A097-4AC3-909B-FB8CEDE0B8C9_pub_th.jpg',
      label: 'Exterior Design',
      span: 'col-span-1',
    },
    {
      src: '/8A5A25AF-5C9A-461B-AA93-8407706698E5_pub_th.jpg',
      label: 'Premium Interior',
      span: 'col-span-1',
    },
    {
      src: '/16A58360-B486-429D-B738-22E4D123BC14_pub_th.jpg',
      label: 'Versatile Storage',
      span: 'col-span-2',
    },
  ];

  return (
    <section id="gallery" className="bg-[#0d0d0d] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#C3002F]" />
              <span className="text-[#C3002F] text-xs font-bold tracking-[0.3em] uppercase">
                Gallery
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-white tracking-tight">
              Designed to Impress
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 grid-rows-2 gap-3 lg:gap-4 h-[500px] lg:h-[600px]">
          {images.map((img) => (
            <div
              key={img.label}
              className={`${img.span} relative overflow-hidden group cursor-pointer`}
            >
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                <span className="text-white text-sm font-semibold">{img.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
