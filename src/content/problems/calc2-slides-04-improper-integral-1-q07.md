---
id: "calc2-slides-04-improper-integral-1-q07"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 04 Improper Integral (1)"
paper_slug: "calc2-slides-04-improper-integral-1"
question_number: 7
question_label: "Example 4"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-04-improper-integral-1-q07.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/2. Integral Tak Wajar/04-Improper Integral (1).pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Evaluate $\int_{-\infty}^{\infty} \frac{1}{1+x^2} \, dx$ or state that it diverges.

## Hint

Split the integral at $0$ and use $\int \frac{dx}{1+x^2} = \tan^{-1} x$. The integrand is even, so the two halves are equal.

## Solution

$$\int_0^{\infty} \frac{1}{1+x^2} \, dx = \lim_{b \to \infty} \int_0^b \frac{1}{1+x^2} \, dx = \lim_{b \to \infty} \left[ \tan^{-1} x \right]_0^b = \lim_{b \to \infty} \left( \tan^{-1} b - \tan^{-1} 0 \right) = \frac{\pi}{2}.$$

Since the integrand is even,

$$\int_{-\infty}^0 \frac{1}{1+x^2} \, dx = \int_0^{\infty} \frac{1}{1+x^2} \, dx = \frac{\pi}{2}.$$

Therefore

$$\int_{-\infty}^{\infty} \frac{1}{1+x^2} \, dx = \frac{\pi}{2} + \frac{\pi}{2} = \pi.$$