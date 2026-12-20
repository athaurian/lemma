---
id: "calc2-slides-04-improper-integral-1-q06"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 04 Improper Integral (1)"
paper_slug: "calc2-slides-04-improper-integral-1"
question_number: 6
question_label: "Example 1"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-04-improper-integral-1-q06.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/2. Integral Tak Wajar/04-Improper Integral (1).pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
  - "The section restarts example numbering, so the printed label Example 1 repeats on another page."
---

## Problem

Find, if possible, $\int_{-\infty}^{-1} x e^{-x^2} \, dx$.

## Hint

Replace $-\infty$ by $a$ and take $a \to -\infty$ at the end. For the inner integral, substitute $u = -x^2$.

## Solution

By definition,

$$\int_{-\infty}^{-1} x e^{-x^2} \, dx = \lim_{a \to -\infty} \int_a^{-1} x e^{-x^2} \, dx.$$

With $u = -x^2$ and $du = -2x \, dx$,

$$\int_a^{-1} x e^{-x^2} \, dx = -\frac{1}{2} \int_a^{-1} e^{-x^2}(-2x \, dx) = \left[ -\frac{1}{2} e^{-x^2} \right]_a^{-1} = -\frac{1}{2} e^{-1} + \frac{1}{2} e^{-a^2}.$$

As $a \to -\infty$, $e^{-a^2} \to 0$, hence

$$\int_{-\infty}^{-1} x e^{-x^2} \, dx = -\frac{1}{2e}.$$

The integral converges.