function Navbar() {
  return (
    <div className="bg-white border-b p-4 flex justify-between items-center">

      <div></div>

      <div className="flex items-center gap-3">
        <img
          src="https://i.pravatar.cc/40"
          className="w-8 h-8 rounded-full"
        />
        <span className="text-sm font-medium">Admin User</span>
      </div>

    </div>
  );
}

export default Navbar;