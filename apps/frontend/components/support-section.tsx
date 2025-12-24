export function SupportSection() {
    return (
        <section className="mx-auto max-w-[1440px] px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Collection Support */}
                <div className="relative rounded-2xl bg-[#f5f5f5] p-6 md:p-8 h-[200px] md:h-[220px]">
                    <h3 className="text-lg md:text-xl font-bold text-[#1E1E1E] mb-2 pr-20 md:pr-32">
                        Collection Support
                    </h3>
                    <p className="text-xs md:text-sm text-[#666] leading-relaxed pr-20 md:pr-32 line-clamp-3">
                        Click here, get a quick collection support. We provide Launchpad, Verified Collection and Verified Creator services.
                    </p>
                    <a
                        href="/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute bottom-6 md:bottom-8 left-6 md:left-8 inline-block rounded-lg bg-[#1E1E1E] px-4 md:px-6 py-2.5 md:py-3 text-center text-xs md:text-sm font-semibold text-white hover:bg-[#333] transition-colors"
                    >
                        Apply Support
                    </a>
                    <img
                        src="https://static.element.bid/build/img/home-support-1-59ad9d82.svg"
                        alt=""
                        className="absolute right-2 md:right-4 bottom-4 md:bottom-6 w-24 h-24 md:w-32 md:h-32 object-contain"
                    />
                </div>

                {/* Trading Support */}
                <div className="relative rounded-2xl bg-[#f5f5f5] p-6 md:p-8 h-[200px] md:h-[220px]">
                    <h3 className="text-lg md:text-xl font-bold text-[#1E1E1E] mb-2 pr-20 md:pr-32">
                        Trading Support
                    </h3>
                    <p className="text-xs md:text-sm text-[#666] leading-relaxed pr-20 md:pr-32 line-clamp-3">
                        Click here, get a quick answer if you have any questions with using Element.
                    </p>
                    <a
                        href="/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute bottom-6 md:bottom-8 left-6 md:left-8 inline-block rounded-lg bg-[#1E1E1E] px-4 md:px-6 py-2.5 md:py-3 text-center text-xs md:text-sm font-semibold text-white hover:bg-[#333] transition-colors"
                    >
                        Apply Support
                    </a>
                    <img
                        src="https://static.element.bid/build/img/home-support-2-423c04ac.svg"
                        alt=""
                        className="absolute right-2 md:right-4 bottom-4 md:bottom-6 w-24 h-24 md:w-32 md:h-32 object-contain"
                    />
                </div>
            </div>
        </section>
    )
}
