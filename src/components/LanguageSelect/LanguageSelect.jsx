import React from 'react'
import { useTranslation } from 'react-i18next';


const LANGS = [
    {value: "uk", label: "UA" },
    {value: "en", label: "EN"}
];

const LanguageSelect = () => {
  const { i18n } = useTranslation();
  const current = (i18n.resolvedLanguage || i18n.language || 'en').split('-')[0];
  const currentLabel = LANGS.find(l => l.value === current)?.label ?? current.toUpperCase();
  return (
    <label>
      <span>{currentLabel}</span>
      <select id="lang" value={i18n.language} onChange={(e) => i18n.changeLanguage(e.target.value)}>
        {LANGS.map( l => {
        <option key={l.value} value={l.value}>{l.label}</option>})}
      </select>
    </label>
  )
}

export default LanguageSelect
