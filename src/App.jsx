function App() {
  return (
    <div className="w-full min-h-screen flex justify-center items-center bg-amber-100">
      <div className="w-10/12 mx-auto">
        {/* Header */}
        <header className="space-y-4">
          <h1 className="text-center font-bold text-5xl text-orange-700">
            Master IT Cambodia
          </h1>

          <p className="text-center text-xl underline">វគ្គសិក្សារបស់យើង</p>

          <p className="text-center text-amber-950">
            បណ្តុះបណ្តាលជំនាញ សម្រាប់បំពេញការងារ និងបង្កើតមុខរបរ
          </p>
        </header>

        {/* Course Grid */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 p-3 gap-6">
          {/* Course 1 */}
          <div className="flex h-[280px] w-full border border-amber-600 shadow-sm rounded-md p-4 gap-4 bg-white">
            <img
              src="https://media.wiley.com/product_data/coverImage300/07/11180813/1118081307.jpg"
              alt="Web Development"
              className="h-full w-1/2 object-contain rounded-md"
            />

            <div className="flex flex-col justify-center gap-3">
              <h2 className="text-xl font-bold text-orange-700">
                Web Development
              </h2>
              <p className="text-sm text-gray-600">
                Learn HTML, CSS, JavaScript and React.
              </p>
              <span className="font-bold text-green-700">Price: $99</span>
            </div>
          </div>

          {/* Course 2 */}
          <div className="flex h-[280px] w-full border border-amber-600 shadow-sm rounded-md p-4 gap-4 bg-white">
            <img
              src="https://www.oreilly.com/api/v2/epubs/urn:orm:book:9780763766580/files/images/cover.jpg"
              alt="Programming"
              className="h-full w-1/2 object-contain rounded-md"
            />

            <div className="flex flex-col justify-center gap-3">
              <h2 className="text-xl font-bold text-orange-700">Programming</h2>
              <p className="text-sm text-gray-600">
                Learn programming fundamentals.
              </p>
              <span className="font-bold text-green-700">Price: $120</span>
            </div>
          </div>

          {/* Course 3 */}
          <div className="flex h-[280px] w-full border border-amber-600 shadow-sm rounded-md p-4 gap-4 bg-white">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRls4JsYqH71-hZjVRjPeRcCo_w323H2KGJc66G06ex4zyVslcTlGWO3E0_&s=10"
              alt="Java Programming"
              className="h-full w-1/2 object-contain rounded-md"
            />

            <div className="flex flex-col justify-center gap-3">
              <h2 className="text-xl font-bold text-orange-700">
                Java Programming
              </h2>
              <p className="text-sm text-gray-600">
                Learn Java programming and OOP.
              </p>
              <span className="font-bold text-green-700">Price: $120</span>
            </div>
          </div>

          {/* Course 4 */}
          <div className="flex h-[280px] w-full border border-amber-600 shadow-sm rounded-md p-4 gap-4 bg-white">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSoleQ2FWLEtw0lx-snVaVBnIeJK9Cx1QerR-uk8AZ3zYF9FcTsAR433S4&s=10"
              alt="Computer Science"
              className="h-full w-1/2 object-contain rounded-md"
            />

            <div className="flex flex-col justify-center gap-3">
              <h2 className="text-xl font-bold text-orange-700">
                Computer Science
              </h2>
              <p className="text-sm text-gray-600">
                Learn computer science fundamentals.
              </p>
              <span className="font-bold text-green-700">Price: $120</span>
            </div>
          </div>
        </div>
        {/* End Course Grid */}
      </div>
      {/* End Main Container */}
    </div>
    // End App
  );
}

export default App;
