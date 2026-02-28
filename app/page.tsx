export const dynamic = 'force-dynamic'; 

export default async function Home() {
  const res = await fetch('https://hybridhub-backend.onrender.com/api/reservations', {
    cache: 'no-store'
  });
  
  const reservations = await res.json();

  return (
    <main className="min-h-screen bg-slate-50 p-10 font-sans">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Dashboard HR</h1>
            <p className="text-slate-500 text-lg mt-1">Monitorizare rezervări birouri - HybridHub Cluj</p>
          </div>
          <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
            Live din Cloud
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="p-5 text-sm font-bold text-slate-600 uppercase tracking-wider">Angajat</th>
                <th className="p-5 text-sm font-bold text-slate-600 uppercase tracking-wider">Locație / Birou</th>
                <th className="p-5 text-sm font-bold text-slate-600 uppercase tracking-wider">Data Rezervată</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {reservations.length > 0 ? (
                reservations.map((item: any) => (
                  <tr key={item.reservation_id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="p-5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold">
                          {item.employee_name.charAt(0)}
                        </div>
                        <span className="font-semibold text-slate-700">{item.employee_name}</span>
                      </div>
                    </td>
                    <td className="p-5 text-slate-600 font-medium">{item.desk_name}</td>
                    <td className="p-5">
                      <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-md text-sm">
                        {new Date(item.reservation_date).toLocaleDateString('ro-RO')}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="p-10 text-center text-slate-400 italic">
                    Încă nu sunt rezervări făcute.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}