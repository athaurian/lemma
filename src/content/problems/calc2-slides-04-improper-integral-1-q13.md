---
id: "calc2-slides-04-improper-integral-1-q13"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 04 Improper Integral (1)"
paper_slug: "calc2-slides-04-improper-integral-1"
question_number: 13
question_label: "Example 7"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-04-improper-integral-1-q13.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/2. Integral Tak Wajar/04-Improper Integral (1).pdf (p. 26)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
  - "The section restarts example numbering, so the printed label Example 7 repeats on another page."
---

## Problem

Evaluate, if possible, the improper integral $\int_0^3 \frac{dx}{(x-1)^{2/3}}$.

## Hint

The integrand is infinite at the interior point $x = 1$. Split the integral there, and note that $\int (x-1)^{-2/3} dx = 3(x-1)^{1/3}$.

## Solution

The integrand tends to infinity at $x = 1$, so

$$\int_0^3 \frac{dx}{(x-1)^{2/3}} = \int_0^1 \frac{dx}{(x-1)^{2/3}} + \int_1^3 \frac{dx}{(x-1)^{2/3}}.$$

For the first part,

$$\int_0^1 \frac{dx}{(x-1)^{2/3}} = \lim_{t \to 1^-} \left[ 3(x-1)^{1/3} \right]_0^t = 3\lim_{t \to 1^-} \left( (t-1)^{1/3} + 1 \right) = 3.$$

For the second part,

$$\int_1^3 \frac{dx}{(x-1)^{2/3}} = \lim_{s \to 1^+} \left[ 3(x-1)^{1/3} \right]_s^3 = 3\lim_{s \to 1^+} \left( 2^{1/3} - (s-1)^{1/3} \right) = 3 \cdot 2^{1/3}.$$

Therefore

$$\int_0^3 \frac{dx}{(x-1)^{2/3}} = 3 + 3\sqrt[3]{2} \approx 6.78.$$