function LanguageSelect({ language, setLanguage }) {
  return (
    <div className="mb-5">
      <label className="block text-lg font-semibold mb-2">
        Select Language
      </label>

      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="hi">Hindi</option>
        <option value="fr">French</option>
        <option value="de">German</option>
        <option value="ja">Japanese</option>
        <option value="es">Spanish</option>
        <option value="it">Italian</option>
        <option value="ko">Korean</option>
        <option value="ru">Russian</option>
        <option value="zh">Chinese</option>
      </select>
    </div>
  );
}

export default LanguageSelect;