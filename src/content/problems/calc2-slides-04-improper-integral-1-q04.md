---
id: "calc2-slides-04-improper-integral-1-q04"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 04 Improper Integral (1)"
paper_slug: "calc2-slides-04-improper-integral-1"
question_number: 4
question_label: "Example 6"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-04-improper-integral-1-q04.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/2. Integral Tak Wajar/04-Improper Integral (1).pdf (p. 9)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
  - "The section restarts example numbering, so the printed label Example 6 repeats on another page."
---

## Problem

Find $\lim_{x \to 1^+} \left( \frac{x}{x-1} - \frac{1}{\ln x} \right)$.

## Hint

The form is $\infty - \infty$. Combine the two fractions into a single quotient, which becomes a $0/0$ form, then apply l'Hôpital's Rule twice.

## Solution

Both terms grow without bound as $x \to 1^+$, so the limit is an $\infty - \infty$ form. Combine the fractions:

$$\frac{x}{x-1} - \frac{1}{\ln x} = \frac{x\ln x - (x-1)}{(x-1)\ln x} = \frac{x\ln x - x + 1}{(x-1)\ln x}.$$

Both the numerator and the denominator tend to $0$ at $x = 1$, so apply l'Hôpital's Rule:

$$\lim_{x \to 1^+} \frac{x\ln x - x + 1}{(x-1)\ln x} = \lim_{x \to 1^+} \frac{\ln x}{\ln x + (x-1)/x}.$$

Multiplying numerator and denominator by $x$,

$$= \lim_{x \to 1^+} \frac{x\ln x}{x - 1 + x\ln x}.$$

This is again a $0/0$ form, so one more application gives

$$\lim_{x \to 1^+} \frac{1 + \ln x}{2 + \ln x} = \frac{1}{2}.$$