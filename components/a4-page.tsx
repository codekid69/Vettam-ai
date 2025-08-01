"use client"

interface A4PageProps {
  pageNumber: number
}

export function A4Page({ pageNumber }: A4PageProps) {
  return (
    <div className="w-full max-w-[794px] bg-white mx-auto shadow-lg border border-gray-200 rounded-sm overflow-hidden">
      {/* Responsive height based on screen size */}
      <div className="min-h-[600px] sm:min-h-[800px] lg:h-[1123px] p-4 sm:p-6 lg:p-8">
        {/* Header Placeholder */}
        <div className="h-8 sm:h-12 border-b border-gray-100 flex items-center justify-center text-gray-400 text-xs sm:text-sm mb-4 sm:mb-6">
          Page {pageNumber} Header Area
        </div>

        {/* Legal Content */}
        <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm leading-relaxed text-gray-900">
          <h2 className="text-base sm:text-lg font-bold mb-3 sm:mb-4">
            {pageNumber === 1 && "Olga Tellis v. Bombay Municipal Corporation (1985)"}
            {pageNumber === 2 && "Constitutional Analysis"}
            {pageNumber === 3 && "Legal Precedents"}
            {pageNumber === 4 && "Conclusion and Recommendations"}
          </h2>

          <div className="space-y-3 sm:space-y-4">
            <div className="flex gap-2 sm:gap-3">
              <span className="font-semibold min-w-[1.5rem] sm:min-w-[2rem] text-xs sm:text-sm">1.</span>
              <div className="text-xs sm:text-sm">
                <strong>Right to Livelihood:</strong> The Supreme Court held that the right to livelihood is an integral
                part of the right to life enshrined in Article 21 of the Constitution. The eviction of pavement dwellers
                without providing alternative accommodation violates this fundamental right.
                <sup className="text-xs ml-1">1</sup>
              </div>
            </div>

            <div className="flex gap-2 sm:gap-3">
              <span className="font-semibold min-w-[1.5rem] sm:min-w-[2rem] text-xs sm:text-sm">2.</span>
              <div className="text-xs sm:text-sm">
                <strong>Procedural Safeguards:</strong> Before any eviction, adequate notice must be given to the
                affected persons. The procedure established by law under Article 21 requires that such notice be
                reasonable and fair, allowing sufficient time for the persons to make alternative arrangements.
                <sup className="text-xs ml-1">2</sup>
              </div>
            </div>

            <div className="flex gap-2 sm:gap-3">
              <span className="font-semibold min-w-[1.5rem] sm:min-w-[2rem] text-xs sm:text-sm">3.</span>
              <div className="text-xs sm:text-sm">
                <strong>State's Obligation:</strong> The State has a constitutional obligation to provide basic
                amenities and shelter to its citizens. The judgment emphasized that the State cannot abdicate its
                responsibility towards the weaker sections of society, particularly those living in abject poverty.
                <sup className="text-xs ml-1">3</sup>
              </div>
            </div>

            {pageNumber === 1 && (
              <>
                <p className="mt-4 sm:mt-6 mb-3 sm:mb-4 text-xs sm:text-sm">
                  This landmark judgment established important principles regarding the rights of urban poor and the
                  obligations of the State in ensuring dignified living conditions for all citizens.
                </p>

                <div className="flex gap-2 sm:gap-3">
                  <span className="font-semibold min-w-[1.5rem] sm:min-w-[2rem] text-xs sm:text-sm">4.</span>
                  <div className="text-xs sm:text-sm">
                    <strong>Judicial Activism:</strong> The case represents a significant example of judicial activism
                    where the Supreme Court expanded the scope of Article 21 to include socio-economic rights, moving
                    beyond a narrow interpretation of civil and political rights.
                    <sup className="text-xs ml-1">4</sup>
                  </div>
                </div>
              </>
            )}

            {pageNumber > 1 && (
              <>
                <p className="mt-4 sm:mt-6 mb-3 sm:mb-4 text-xs sm:text-sm">
                  The implications of this judgment extend far beyond the immediate case, establishing precedents for
                  urban planning, housing policy, and the protection of vulnerable populations in India's rapidly
                  urbanizing landscape.
                </p>

                <div className="flex gap-2 sm:gap-3">
                  <span className="font-semibold min-w-[1.5rem] sm:min-w-[2rem] text-xs sm:text-sm">
                    {pageNumber + 3}.
                  </span>
                  <div className="text-xs sm:text-sm">
                    <strong>Contemporary Relevance:</strong> The principles established in Olga Tellis continue to
                    influence contemporary jurisprudence on housing rights, urban development, and the balance between
                    development projects and human rights protection.
                    <sup className="text-xs ml-1">{pageNumber + 3}</sup>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Footer Placeholder */}
        
      </div>
    </div>
  )
}
