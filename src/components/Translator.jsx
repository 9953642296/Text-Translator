import { useState } from "react";
import axios from "axios";
import LanguageSelect from "./LanguageSelect";
import Result from "./Result";

function Translator() {
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("hi");
  const [translatedText, setTranslatedText] = useState("");
  const [loading, setLoading] = useState(false);

  const translate = async () => {
    if (!text.trim()) {
      alert("Please enter text.");
      return;
    }

    setLoading(true);

    try {
      const options = {
        method: "POST",
        url: "https://free-google-translator.p.rapidapi.com/external-api/free-google-translator",
        params: {
          from: "en",
          to: language,
          query: text,
        },
        headers: {
          "x-rapidapi-key": "94161ca782msh85657f4638bb82ep18cef9jsnd9c74b95a7d9",
          "x-rapidapi-host": "free-google-translator.p.rapidapi.com",
        },
      };

      const response = await axios.request(options);

      console.log(response.data);

      setTranslatedText(
        response.data.translation ||
        response.data.translatedText ||
        response.data.data ||
        JSON.stringify(response.data)
      );
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert(error.response?.data?.message || "Translation Failed");
    }

    setLoading(false);
  };

  return (
    <div>
      <textarea
        rows="6"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter English Text..."
        className="w-full border border-gray-300 rounded-lg p-4 mb-5"
      />

      <LanguageSelect
        language={language}
        setLanguage={setLanguage}
      />

      <button
        onClick={translate}
        className="w-full bg-blue-600 text-white py-3 rounded-lg mt-5"
      >
        {loading ? "Translating..." : "Translate"}
      </button>

      <Result translatedText={translatedText} />
    </div>
  );
}

export default Translator;