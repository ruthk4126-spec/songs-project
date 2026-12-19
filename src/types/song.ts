/**
 * טיפוס המייצג שיר במערכת.
 * משמש עבור נתוני הדמה, טבלת הניהול, כרטיסי השירים ועמוד הפרטים.
 */
export type Song = {
  id: number;
  title: string;
  performer: string;
  category: string;
  /** תיאור קצר – מוצג בכרטיס ובטבלה */
  description: string;
  /** תמונת השיר (נתיב מיובא מתוך assets) */
  image: string;
  /** שנת יצירה / הוצאה */
  year: number;
  /** משך השיר כטקסט לתצוגה, לדוגמה "4:12" */
  duration: string;
  /** רשימת המצוינים: מקור הלחן / המלחין */
  composers: string[];
  /** מילות השיר – שורה לכל שורה */
  lyrics: string[];
};
