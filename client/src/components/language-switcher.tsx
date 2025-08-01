import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLanguage, type Language } from "@/hooks/use-language";

export function LanguageSwitcher() {
  const { language, changeLanguage } = useLanguage();

  const languages = [
    { value: 'en', label: 'English' },
    { value: 'hi', label: 'हिन्दी' },
    { value: 'mr', label: 'मराठी' }
  ];

  return (
    <Select value={language} onValueChange={(value: Language) => changeLanguage(value)}>
      <SelectTrigger className="w-36 bg-white/20 border-white/40 text-white backdrop-blur-md hover:bg-white/30 transition-all duration-200 rounded-xl shadow-lg focus:ring-green-400">
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="bg-white/95 backdrop-blur-md border-green-200/50 rounded-xl shadow-green">
        {languages.map((lang) => (
          <SelectItem key={lang.value} value={lang.value} className="hover:bg-green-50 rounded-lg font-medium">
            {lang.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
