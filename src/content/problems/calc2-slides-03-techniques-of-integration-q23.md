---
id: "calc2-slides-03-techniques-of-integration-q23"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 03-Techniques of Integration"
paper_slug: "calc2-slides-03-techniques-of-integration"
question_number: 23
question_label: "Example 6 (Section 7.5)"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-03-techniques-of-integration-q23.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/03-Techniques of Integration.pdf (p. 39)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Some Distinct, Some Repeated Linear Factors Find $\int \frac{3x^{2}-8x+13}{(x+3)(x-1)^{2}}\,dx$.

## Hint

Decompose as $\frac{A}{x+3}+\frac{B}{x-1}+\frac{C}{(x-1)^{2}}$, then substitute the roots $x=-3$ and $x=1$ before picking one more value to find the remaining constant.

## Solution

Decompose the integrand:

$$\frac{3x^{2}-8x+13}{(x+3)(x-1)^{2}}=\frac{A}{x+3}+\frac{B}{x-1}+\frac{C}{(x-1)^{2}}.$$

Clearing the fractions gives

$$3x^{2}-8x+13=A(x-1)^{2}+B(x+3)(x-1)+C(x+3).$$

Substituting $x=1$, $x=-3$, and $x=0$:

- $x=1$: $C=2$ because $8=C(4)$.
- $x=-3$: $A=4$ because $64=A(16)$.
- $x=0$: $B=-1$ because $13=A(1)+B(3)(-1)+C(3)=4-3B+6$.

Therefore

$$\int\frac{3x^{2}-8x+13}{(x+3)(x-1)^{2}}\,dx=4\int\frac{dx}{x+3}-\int\frac{dx}{x-1}+2\int\frac{dx}{(x-1)^{2}},$$

that is,

$$\int\frac{3x^{2}-8x+13}{(x+3)(x-1)^{2}}\,dx=4\ln|x+3|-\ln|x-1|-\frac{2}{x-1}+C.$$