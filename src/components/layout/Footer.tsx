export default function Footer() {
  return (
    <footer className="bg-[#F8FFF8] border-t border-[#DCFCE7] mt-auto">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-[#111827] mb-4 font-display">FreshMart Supermarket</h3>
            <p className="text-gray-600 leading-relaxed">A local grocery store experience designed for families, busy professionals, and everyday shoppers. Fresh products delivered daily with friendly service.</p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.25em] text-[#16A34A] mb-4">Customer Support</h4>
            <ul className="space-y-3 text-gray-600 text-sm">
              <li>Help Center</li>
              <li>Order Tracking</li>
              <li>Returns & Refunds</li>
              <li>Payment Support</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.25em] text-[#16A34A] mb-4">Delivery Information</h4>
            <ul className="space-y-3 text-gray-600 text-sm">
              <li>Same-day Local Delivery</li>
              <li>Free delivery over $50</li>
              <li>Fresh produce packing</li>
              <li>Secure doorstep drop-off</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.25em] text-[#16A34A] mb-4">Contact Details</h4>
            <p className="text-gray-600 text-sm">123 Green Market Lane</p>
            <p className="text-gray-600 text-sm">Local City, 12345</p>
            <p className="text-gray-600 text-sm mt-3">support@freshmart.demo</p>
            <p className="text-gray-600 text-sm">+1 (555) 123-4567</p>
          </div>
        </div>

        <div className="mt-10 border-t border-[#DCFCE7] pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="text-sm text-[#4B5563]">&copy; {new Date().getFullYear()} FreshMart Supermarket. All rights reserved.</div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-[#4B5563]">
            <span className="hover:text-[#16A34A] cursor-pointer">About FreshMart</span>
            <span className="hover:text-[#16A34A] cursor-pointer">Quick Links</span>
            <span className="hover:text-[#16A34A] cursor-pointer">Privacy Policy</span>
            <span className="hover:text-[#16A34A] cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
