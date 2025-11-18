import { EligibilityFormData, SchemeData, Language } from '../types';

// In a real scenario, this would be an API call. For this app, we load a static JSON.
export const loadSchemes = async (): Promise<SchemeData[]> => {
  try {
    const response = await fetch('/services/schemes.json');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data as SchemeData[];
  } catch (error) {
    console.error("Could not load schemes:", error);
    return []; // Return empty array on error
  }
};

// FIX: Defined a more specific type for the processed form data to ensure type safety
// during rule evaluation. This resolves several comparison and `includes` method errors.
type ProcessedFormData = Omit<EligibilityFormData, 'age' | 'income' | 'family_members'> & {
    age: number;
    income: number;
    family_members: number;
    is_senior: boolean;
};

export const checkAllSchemes = (
  formData: EligibilityFormData,
  allSchemes: SchemeData[],
  language: Language
): {
  eligible: SchemeData[];
  ineligible: SchemeData[];
  reasons: Record<string, string>;
} => {
  const eligible: SchemeData[] = [];
  const ineligible: SchemeData[] = [];
  const reasons: Record<string, string> = {};

  const processedData: ProcessedFormData = {
    ...formData,
    age: Number(formData.age) || 0,
    income: Number(formData.income) || 0,
    family_members: Number(formData.family_members) || 0,
    is_senior: (Number(formData.age) || 0) >= 60,
    has_bpl_card: formData.ration_card_type === 'bpl' || formData.ration_card_type === 'aay'
  };

  allSchemes.forEach(scheme => {
    let isEligible = true;
    const failureReasons: string[] = [];

    // Rule checking logic
    const rules = scheme.rules;
    if (rules.age_min !== undefined && processedData.age < rules.age_min) {
        isEligible = false;
        failureReasons.push(scheme.reasoning.age_min?.[`ineligible_${language}`]);
    }
    if (rules.age_max !== undefined && processedData.age > rules.age_max) {
        isEligible = false;
        failureReasons.push(scheme.reasoning.age_max?.[`ineligible_${language}`]);
    }
    if (rules.income_max !== undefined && processedData.income > rules.income_max) {
        isEligible = false;
        failureReasons.push(scheme.reasoning.income_max?.[`ineligible_${language}`]);
    }
    if (rules.gender && !rules.gender.includes(processedData.gender as 'male' | 'female')) {
        isEligible = false;
        failureReasons.push(scheme.reasoning.gender?.[`ineligible_${language}`]);
    }
    if (rules.category && !rules.category.includes(processedData.category)) {
        isEligible = false;
        failureReasons.push(scheme.reasoning.category?.[`ineligible_${language}`]);
    }
    if (rules.location && !rules.location.includes(processedData.location)) {
        isEligible = false;
        failureReasons.push(scheme.reasoning.location?.[`ineligible_${language}`]);
    }
     if (rules.marital_status && !rules.marital_status.includes(processedData.marital_status)) {
        isEligible = false;
        failureReasons.push(scheme.reasoning.marital_status?.[`ineligible_${language}`]);
    }
    if (rules.is_farmer === true && !processedData.is_farmer) {
        isEligible = false;
        failureReasons.push(scheme.reasoning.is_farmer?.[`ineligible_${language}`]);
    }
    if (rules.is_student === true && !processedData.is_student) {
        isEligible = false;
        failureReasons.push(scheme.reasoning.is_student?.[`ineligible_${language}`]);
    }
    if (rules.is_disabled === true && !processedData.is_disabled) {
        isEligible = false;
        failureReasons.push(scheme.reasoning.is_disabled?.[`ineligible_${language}`]);
    }
    if (rules.bpl_required === true && !processedData.has_bpl_card) {
        isEligible = false;
        failureReasons.push(scheme.reasoning.bpl_required?.[`ineligible_${language}`]);
    }
    if (rules.is_not_own_house === true && processedData.housing_status === 'own') {
        isEligible = false;
        failureReasons.push(scheme.reasoning.is_not_own_house?.[`ineligible_${language}`]);
    }

    if (isEligible) {
      eligible.push(scheme);
      reasons[scheme.id] = language === 'en' ? 'You meet all the eligibility criteria.' : 'तुम्ही सर्व पात्रता निकष पूर्ण करता.';
    } else {
      ineligible.push(scheme);
      reasons[scheme.id] = failureReasons.filter(Boolean).join(' ');
    }
  });

  return { eligible, ineligible, reasons };
};
