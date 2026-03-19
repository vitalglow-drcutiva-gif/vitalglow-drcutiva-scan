const form = document.getElementById("metabolic-form");
const resultsPanel = document.getElementById("results-panel");
const sexField = document.getElementById("sex");
const referenceWrapper = document.getElementById("reference-wrapper");
const abdominalReferenceField = document.getElementById("abdominal-reference");
const waistField = document.getElementById("waist");

const bmiValue = document.getElementById("bmi-value");
const bmiClassification = document.getElementById("bmi-classification");
const waistRiskLevel = document.getElementById("waist-risk-level");
const waistRiskDetail = document.getElementById("waist-risk-detail");
const vitalScore = document.getElementById("vital-score");
const vitalClassification = document.getElementById("vital-classification");
const vitalSummary = document.getElementById("vital-summary");
const waistNote = document.getElementById("waist-note");
const clinicalInterpretation = document.getElementById("clinical-interpretation");
const motivationMessage = document.getElementById("motivation-message");

function getBmiCategory(bmi) {
  if (bmi < 18.5) {
    return {
      label: "Bajo peso",
      interpretation: "Tu peso está por debajo del rango habitual y conviene revisar reserva muscular, energía disponible y nutrición."
    };
  }

  if (bmi < 25) {
    return {
      label: "Normopeso",
      interpretation: "Tu IMC se ubica en un rango favorable y ofrece una base más protectora para el equilibrio metabólico."
    };
  }

  if (bmi < 30) {
    return {
      label: "Sobrepeso",
      interpretation: "Aparece una señal de exceso adiposo que puede afectar la regulación de saciedad y la eficiencia metabólica."
    };
  }

  return {
    label: "Obesidad",
    interpretation: "La carga adiposa ya sugiere un riesgo metabólico progresivo y un margen claro de intervención oportuna."
  };
}

function getWaistRisk(referenceSex, waist) {
  const thresholds = referenceSex === "male"
    ? { low: 94, high: 102 }
    : { low: 80, high: 88 };

  if (waist < thresholds.low) {
    return {
      label: "Bajo",
      detail: "La circunferencia abdominal se mantiene en un rango metabólicamente más protector."
    };
  }

  if (waist < thresholds.high) {
    return {
      label: "Incrementado",
      detail: "Ya existe acumulación abdominal con impacto potencial sobre sensibilidad a la insulina y control de apetito."
    };
  }

  return {
    label: "Alto",
    detail: "La adiposidad central es alta y eleva el riesgo metabólico progresivo."
  };
}

function calculateVitalScore({ bmi, age, waist, referenceSex, omitWaist }) {
  const bmiScore = bmi < 25 ? 40 : bmi < 30 ? 25 : 10;
  const ageScore = age < 35 ? 20 : age < 50 ? 15 : 10;
  const waistScore = omitWaist
    ? null
    : referenceSex === "male"
      ? waist < 94 ? 40 : waist < 102 ? 25 : 10
      : waist < 80 ? 40 : waist < 88 ? 25 : 10;

  const rawTotal = omitWaist ? bmiScore + ageScore : bmiScore + waistScore + ageScore;
  const total = omitWaist
    ? Math.round((rawTotal / 60) * 100)
    : rawTotal;

  return {
    bmiScore,
    waistScore,
    ageScore,
    total,
    omitWaist
  };
}

function getVitalNarrative(score, bmiCategory, waistRisk, age, bmi, omitWaist) {
  if (score >= 80) {
    return {
      classification: "Metabolismo estable",
      summary: omitWaist
        ? "Predomina una señal de estabilidad metabólica relativa con lectura abdominal omitida."
        : "Predomina una señal de estabilidad metabólica relativa.",
      interpretation: omitWaist
        ? `Tu Índice VitalGlow sugiere una base funcional favorable a partir de IMC y edad. El IMC en ${bmiCategory.label.toLowerCase()} indica una plataforma razonable de equilibrio metabólico. Como la circunferencia abdominal se omitió del índice, esta lectura es orientativa y no valora acumulación abdominal; aun así, hoy existe margen para sostener regulación de saciedad, composición corporal y hábitos protectores.`
        : `Tu Índice VitalGlow sugiere una base funcional favorable. El IMC en ${bmiCategory.label.toLowerCase()} y un riesgo abdominal ${waistRisk.label.toLowerCase()} indican buena contención de acumulación abdominal y menor presión metabólica progresiva. A los ${age} años, el objetivo es sostener hábitos protectores para preservar saciedad, composición corporal y eficiencia metabólica.`,
      motivation: "Tu lectura muestra estabilidad metabólica relativa. La recomendación es sostener hábitos protectores para conservar este terreno favorable."
    };
  }

  if (score >= 60) {
    return {
      classification: "Metabolismo vulnerable",
      summary: omitWaist
        ? "Existen señales funcionales a intervenir, con lectura abdominal omitida."
        : "Ya existen señales funcionales que conviene intervenir a tiempo.",
      interpretation: omitWaist
        ? `Tu puntaje muestra un metabolismo vulnerable a partir de IMC y edad. Un IMC de ${bmi.toFixed(1)} ya sugiere una eficiencia metabólica menos favorable y posible alteración de regulación de saciedad. Como la circunferencia abdominal fue omitida del índice, esta lectura no cuantifica acumulación abdominal, pero sí identifica un margen de intervención oportuna para evitar progresión metabólica.`
        : `Tu puntaje muestra un metabolismo vulnerable. El cruce entre un IMC de ${bmi.toFixed(1)} y un riesgo abdominal ${waistRisk.label.toLowerCase()} sugiere inicio de acumulación abdominal y una regulación de saciedad menos eficiente de lo ideal. No es una fase tardía, pero sí un punto con margen de intervención oportuna antes de que el riesgo metabólico progresivo se consolide.`,
      motivation: "Existen señales funcionales que conviene intervenir a tiempo. Un plan adecuado puede mejorar cintura, saciedad y respuesta metabólica antes de que el deterioro avance."
    };
  }

  return {
    classification: "Sabotaje metabólico probable",
    summary: omitWaist
      ? "Se observan señales de compromiso metabólico con lectura abdominal omitida."
      : "Se observan señales de compromiso metabólico que requieren intervención estratégica.",
    interpretation: omitWaist
      ? `Tu resultado apunta a sabotaje metabólico probable. El IMC en ${bmiCategory.label.toLowerCase()} y la edad ya configuran una señal de compromiso metabólico, con posible alteración de regulación de saciedad y menor flexibilidad para controlar peso. Como la circunferencia abdominal no hizo parte del índice, esta lectura es orientativa y no cuantifica acumulación abdominal, pero sí justifica intervención estratégica y acompañamiento.`
      : `Tu resultado apunta a sabotaje metabólico probable. La combinación de IMC en ${bmiCategory.label.toLowerCase()}, acumulación abdominal ${waistRisk.label.toLowerCase()} y edad genera una lectura consistente con mayor riesgo metabólico progresivo, alteración en regulación de saciedad y menor flexibilidad para controlar peso y perímetro abdominal. El margen de mejora existe, pero requiere intervención estratégica y acompañamiento.`,
    motivation: "Hay señales de compromiso metabólico que requieren intervención estratégica y acompañamiento. Actuar ahora puede cambiar el curso de tu salud metabólica con mucha más precisión."
  };
}

function shouldShowReferenceField(sex) {
  return sex === "other" || sex === "undisclosed";
}

function updateConditionalReferenceField() {
  const showReferenceField = shouldShowReferenceField(sexField.value);
  const omitWaist = showReferenceField && abdominalReferenceField.value === "omit";

  referenceWrapper.classList.toggle("hidden-field", !showReferenceField);
  abdominalReferenceField.required = showReferenceField;
  waistField.required = !omitWaist;

  if (!showReferenceField) {
    abdominalReferenceField.value = "";
    waistField.required = true;
  }
}

sexField.addEventListener("change", updateConditionalReferenceField);
abdominalReferenceField.addEventListener("change", updateConditionalReferenceField);
updateConditionalReferenceField();

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const weight = Number(document.getElementById("weight").value);
  const heightCm = Number(document.getElementById("height").value);
  const age = Number(document.getElementById("age").value);
  const sex = sexField.value;
  const waist = Number(document.getElementById("waist").value);
  const abdominalReference = abdominalReferenceField.value;

  const needsReference = shouldShowReferenceField(sex);
  const omitWaist = needsReference && abdominalReference === "omit";
  const referenceSex = needsReference ? abdominalReference : sex;

  if (!weight || !heightCm || !age || !sex || (!omitWaist && !waist) || (needsReference && !abdominalReference)) {
    return;
  }

  const heightM = heightCm / 100;
  const bmi = weight / (heightM * heightM);
  const bmiCategory = getBmiCategory(bmi);
  const waistRisk = omitWaist ? null : getWaistRisk(referenceSex, waist);
  const score = calculateVitalScore({ bmi, age, waist, referenceSex, omitWaist });
  const narrative = getVitalNarrative(score.total, bmiCategory, waistRisk, age, bmi, omitWaist);

  bmiValue.textContent = bmi.toFixed(1);
  bmiClassification.textContent = `${bmiCategory.label}. ${bmiCategory.interpretation}`;
  waistRiskLevel.textContent = omitWaist ? "Omitido" : waistRisk.label;
  waistRiskDetail.textContent = omitWaist
    ? "La circunferencia abdominal no se utilizó en el índice por la referencia fisiológica seleccionada."
    : waistRisk.detail;
  vitalScore.textContent = score.total;
  vitalClassification.textContent = narrative.classification;
  vitalSummary.textContent = omitWaist
    ? `Puntaje IMC ${score.bmiScore}/40 y edad ${score.ageScore}/20, normalizado a una escala final de 0 a 100. ${narrative.summary}`
    : `Puntaje IMC ${score.bmiScore}/40, cintura ${score.waistScore}/40 y edad ${score.ageScore}/20. ${narrative.summary}`;
  waistNote.classList.toggle("hidden-field", !omitWaist);
  clinicalInterpretation.textContent = narrative.interpretation;
  motivationMessage.textContent = narrative.motivation;

  resultsPanel.classList.remove("ready");
  void resultsPanel.offsetWidth;
  resultsPanel.classList.add("ready");
});
