function Result({ translatedText }) {
  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold mb-3">
        Translated Text
      </h2>

      <div className="border border-gray-300 rounded-lg p-4 min-h-32 bg-gray-100">
        {translatedText || "Translation will appear here..."}
      </div>
    </div>
  );
}

export default Result;