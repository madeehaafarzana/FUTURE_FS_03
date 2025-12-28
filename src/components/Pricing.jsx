export default function Pricing() {
  return (
    <section className="text-center py-24">
      <h2 className="text-4xl font-bold mb-10">Choose your plan</h2>
      <div className="flex flex-wrap justify-center gap-8">
        <div className="border border-gray-700 p-8 rounded-xl w-64">
          <h3 className="text-xl font-bold mb-2">Free</h3>
          <p className="text-gray-400">Ads included</p>
        </div>
        <div className="border border-green-500 p-8 rounded-xl w-64">
          <h3 className="text-xl font-bold mb-2">Premium</h3>
          <p className="text-gray-400">No ads · Offline · High quality</p>
        </div>
      </div>
    </section>
  );
}
