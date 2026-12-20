---
id: "calc2-slides-04-improper-integral-1-q09"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 04 Improper Integral (1)"
paper_slug: "calc2-slides-04-improper-integral-1"
question_number: 9
question_label: "Example 7"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-04-improper-integral-1-q09.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/2. Integral Tak Wajar/04-Improper Integral (1).pdf (p. 19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
  - "The section restarts example numbering, so the printed label Example 7 repeats on another page."
---

## Problem

Show that $\int_1^{\infty} 1/x^p \, dx$ diverges for $p \le 1$ and converges for $p > 1$.

## Hint

Compute $\int_1^b x^{-p} dx$ explicitly for $p \neq 1$ and let $b \to \infty$. Treat $p = 1$ separately.

## Solution

For $p \neq 1$,

$$\int_1^b x^{-p} \, dx = \left[ \frac{x^{1-p}}{1-p} \right]_1^b = \frac{b^{1-p} - 1}{1-p}.$$

If $p > 1$, then $1 - p < 0$ and $b^{1-p} \to 0$, so the limit is $\frac{1}{p-1}$ and the integral converges. If $p < 1$, then $1 - p > 0$ and $b^{1-p} \to \infty$, so the integral diverges. For $p = 1$,

$$\int_1^b \frac{1}{x} \, dx = \ln b \to \infty,$$

so the integral diverges as well. This proves both claims.