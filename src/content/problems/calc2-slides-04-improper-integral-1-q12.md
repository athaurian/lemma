---
id: "calc2-slides-04-improper-integral-1-q12"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 04 Improper Integral (1)"
paper_slug: "calc2-slides-04-improper-integral-1"
question_number: 12
question_label: "Example 6"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-04-improper-integral-1-q12.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/2. Integral Tak Wajar/04-Improper Integral (1).pdf (p. 25)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
  - "The section restarts example numbering, so the printed label Example 6 repeats on another page."
---

## Problem

Show that $\int_{-2}^1 1/x^2 \, dx$ diverges.

## Hint

The integrand is infinite at the interior point $x = 0$. Split the integral there and check each half.

## Solution

The integrand is infinite at $x = 0$, which lies inside $[-2, 1]$, so

$$\int_{-2}^1 \frac{1}{x^2} \, dx = \int_{-2}^0 \frac{1}{x^2} \, dx + \int_0^1 \frac{1}{x^2} \, dx.$$

The second integral is

$$\int_0^1 \frac{1}{x^2} \, dx = \lim_{t \to 0^+} \left[ -\frac{1}{x} \right]_t^1 = \lim_{t \to 0^+} \left( \frac{1}{t} - 1 \right) = \infty,$$

which diverges by the $p$-test with $p = 2 \ge 1$. Since one of the two integrals diverges, the original integral diverges.