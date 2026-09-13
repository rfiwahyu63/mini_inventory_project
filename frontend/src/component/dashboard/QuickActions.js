import Link from "next/link";

function QuickActions(){
  return (
    <section> 
      <h1>Quick Actions</h1>

      <div>
        <Link href="/dashboard/products/create">
          Tambah Produk 
        </Link> 
        <Link href="/dashboard/stock_movements/in">
          Stok Masuk
        </Link> 
        <Link href="/dashboard/stock_movements/out">
          Stok Keluar
        </Link> 
      </div>

      
    </section>
  );
}

export default QuickActions;