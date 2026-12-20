---
id: "calc2-slides-04-improper-integral-1-q02"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 04 Improper Integral (1)"
paper_slug: "calc2-slides-04-improper-integral-1"
question_number: 2
question_label: "Example 3"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-04-improper-integral-1-q02.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/2. Integral Tak Wajar/04-Improper Integral (1).pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Find $\lim_{x \to 0} \frac{\tan 2x}{\ln(1+x)}$.

## Hint

At $x = 0$ both the numerator and the denominator vanish, so the form is $0/0$. Apply l'Hôpital's Rule once.

## Solution

Since $\tan 2x \to 0$ and $\ln(1+x) \to 0$ as $x \to 0$, the limit has the form $0/0$. By l'Hôpital's Rule,

$$\lim_{x \to 0} \frac{\tan 2x}{\ln(1+x)} = \lim_{x \to 0} \frac{2\sec^2 2x}{1/(1+x)} = \frac{2 \cdot 1}{1} = 2.$$