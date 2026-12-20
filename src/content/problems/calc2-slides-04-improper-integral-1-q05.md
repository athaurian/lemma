---
id: "calc2-slides-04-improper-integral-1-q05"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 04 Improper Integral (1)"
paper_slug: "calc2-slides-04-improper-integral-1"
question_number: 5
question_label: "Example 7"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-04-improper-integral-1-q05.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/2. Integral Tak Wajar/04-Improper Integral (1).pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
  - "The section restarts example numbering, so the printed label Example 7 repeats on another page."
---

## Problem

Find $\lim_{x \to 0^+} (x+1)^{\cot x}$.

## Hint

The form is $1^\infty$. Take the logarithm, which turns the power into a product, and evaluate the resulting $0/0$ limit by l'Hôpital's Rule.

## Solution

Set $y = (x+1)^{\cot x}$. As $x \to 0^+$, the base tends to $1$ and the exponent $\cot x$ tends to $+\infty$, so the form is $1^\infty$. Taking logarithms,

$$\ln y = \cot x \ln(x+1) = \frac{\ln(x+1)}{\tan x}.$$

The right side is a $0/0$ form. By l'Hôpital's Rule,

$$\lim_{x \to 0^+} \ln y = \lim_{x \to 0^+} \frac{\ln(x+1)}{\tan x} = \lim_{x \to 0^+} \frac{1/(x+1)}{\sec^2 x} = 1.$$

Since $y = e^{\ln y}$ and the exponential function is continuous,

$$\lim_{x \to 0^+} y = \exp\left( \lim_{x \to 0^+} \ln y \right) = e^1 = e.$$