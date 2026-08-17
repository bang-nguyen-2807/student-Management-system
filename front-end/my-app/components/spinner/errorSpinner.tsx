export default function ErrorSpiner({ err }: { err: string }) {
    return (
        <div className="p-6 text-center bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-400 max-w-lg mx-auto my-8">
            <h2 className="text-xl font-bold">Lỗi khi tải dữ liệu</h2>
            <p className="text-sm mt-2 text-rose-300/80">{err}</p>
        </div>
    )
}