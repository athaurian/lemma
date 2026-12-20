---
id: "calc2-slides-03-techniques-of-integration-q21"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 03-Techniques of Integration"
paper_slug: "calc2-slides-03-techniques-of-integration"
question_number: 21
question_label: "Example 4 (Section 7.5)"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-03-techniques-of-integration-q21.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/03-Techniques of Integration.pdf (p. 37)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Distinct Linear Factors Find $\int \frac{5x+3}{x^{3}-2x^{2}-3x}\,dx$.

## Hint

Factor the denominator as $x(x+1)(x-3)$ and decompose the integrand into $\frac{A}{x}+\frac{B}{x+1}+\frac{C}{x-3}$. Substituting the roots of the denominator determines $A$, $B$, and $C$ quickly.

## Solution

Since $x^{3}-2x^{2}-3x=x(x^{2}-2x-3)=x(x+1)(x-3)$, write

$$\frac{5x+3}{x(x+1)(x-3)}=\frac{A}{x}+\frac{B}{x+1}+\frac{C}{x-3}.$$

Clearing the fractions gives

$$5x+3=A(x+1)(x-3)+Bx(x-3)+Cx(x+1).$$

Substituting $x=0$, $x=-1$, and $x=3$:

- $x=0$: $A=-1$ because $3=A(-3)$.
- $x=-1$: $B=-\frac{1}{2}$ because $-2=B(4)$.
- $x=3$: $C=\frac{3}{2}$ because $18=C(12)$.

Therefore

$$\int\frac{5x+3}{x^{3}-2x^{2}-3x}\,dx=-\int\frac{dx}{x}-\frac{1}{2}\int\frac{dx}{x+1}+\frac{3}{2}\int\frac{dx}{x-3},$$

that is,

$$\int\frac{5x+3}{x^{3}-2x^{2}-3x}\,dx=-\ln|x|-\frac{1}{2}\ln|x+1|+\frac{3}{2}\ln|x-3|+C.$$