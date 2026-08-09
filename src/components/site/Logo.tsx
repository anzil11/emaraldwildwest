export function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <img
        src="/em-removebg-preview.png"
        style={{ width: "65px" }}
        alt="Emarald Wild West Resorts"
      />
    </div>
  );
}
