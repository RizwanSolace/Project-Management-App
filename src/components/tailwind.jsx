export default function Tailwind(){
   return(
    <>
    <div className="flex justify-between items-center bg-gray-800 text-white p-4">
  <h1 className="text-lg font-bold">Logo</h1>
  <div className="space-x-4">
    <a href="/home">Home</a>
    <a href="/about">About</a>
  </div>
</div>
    <div className="max-w-sm p-6 bg-white rounded-xl shadow-md">
  <h2 className="text-xl font-bold text-yellow-800">Card Title</h2>
  <p className="text-gray-600">Some description</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <div className="bg-red-200 p-4">1</div>
  <div className="bg-blue-200 p-4">2</div>
  <div className="bg-green-200 p-4">3</div>
</div>
    </>
   )
}
