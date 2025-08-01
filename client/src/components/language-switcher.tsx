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
      <SelectTrigger className="w-32 bg-grey-50 border-grey-200 focus:ring-primary-green">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {languages.map((lang) => (
          <SelectItem key={lang.value} value={lang.value}>
            {lang.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
