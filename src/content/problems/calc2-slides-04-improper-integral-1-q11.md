---
id: "calc2-slides-04-improper-integral-1-q11"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 04 Improper Integral (1)"
paper_slug: "calc2-slides-04-improper-integral-1"
question_number: 11
question_label: "Example 4"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-04-improper-integral-1-q11.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/2. Integral Tak Wajar/04-Improper Integral (1).pdf (p. 23)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
  - "The section restarts example numbering, so the printed label Example 4 repeats on another page."
---

## Problem

Show that $\int_0^1 \frac{1}{x^p} \, dx$ converges if $p < 1$, but diverges if $p \ge 1$.

## Hint

Integrate $x^{-p}$ from $t$ to $1$ and let $t \to 0^+$. Treat $p = 1$ separately.

## Solution

For $p \neq 1$,

$$\int_t^1 x^{-p} \, dx = \left[ \frac{x^{1-p}}{1-p} \right]_t^1 = \frac{1 - t^{1-p}}{1-p}.$$

If $p < 1$, then $1-p > 0$ and $t^{1-p} \to 0$, so the limit is $\frac{1}{1-p}$ and the integral converges. If $p > 1$, then $1-p < 0$ and $t^{1-p} \to \infty$, so the integral diverges. For $p = 1$,

$$\int_t^1 \frac{dx}{x} = -\ln t \to \infty,$$

so the integral diverges as well. This proves both claims.