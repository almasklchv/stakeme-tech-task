export const countryToCode: Record<string, string> = {
  "United States": "US",
  Germany: "DE",
  Lithuania: "LT",
  Canada: "CA",
  Singapore: "SG",
  "United Kingdom": "GB",
  France: "FR",
  Netherlands: "NL",
  Japan: "JP",
  Australia: "AU",
  Brazil: "BR",
  India: "IN",
  China: "CN",
  Russia: "RU",
  "South Korea": "KR",
}

export function getCountryCode(countryName: string): string {
  return countryToCode[countryName] || "UN"
}
