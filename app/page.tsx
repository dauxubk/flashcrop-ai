export default function Home() {
  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <h1 className="text-2xl font-bold mb-4">
        PDF → Flashcard Crop Tool
      </h1>

      <p className="text-gray-600 mb-6">
        Upload PDF và chọn vùng ảnh để tạo flashcard
      </p>

      <input
        type="file"
        accept="application/pdf"
        className="border p-2 rounded"
      />
    </main>
  );
}