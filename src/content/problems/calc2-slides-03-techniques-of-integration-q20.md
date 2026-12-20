---
id: "calc2-slides-03-techniques-of-integration-q20"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 03-Techniques of Integration"
paper_slug: "calc2-slides-03-techniques-of-integration"
question_number: 20
question_label: "Example 3 (Section 7.5)"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-03-techniques-of-integration-q20.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/03-Techniques of Integration.pdf (pp. 35-36)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
  - "The example spans two slides: page 35 sets up the decomposition and page 36 solves for A and B and integrates."
---

## Problem

Distinct Linear Factors Decompose $(3x-1)/(x^{2}-x-6)$ and then find its indefinite integral.

## Hint

Factor $x^{2}-x-6=(x+2)(x-3)$ and write $\frac{3x-1}{(x+2)(x-3)}=\frac{A}{x+2}+\frac{B}{x-3}$. Clear the fractions and equate coefficients of like powers of $x$.

## Solution

Since $x^{2}-x-6=(x+2)(x-3)$, look for a decomposition

$$\frac{3x-1}{(x+2)(x-3)}=\frac{A}{x+2}+\frac{B}{x-3}.$$

Multiplying both sides by $(x+2)(x-3)$ gives

$$3x-1=A(x-3)+B(x+2)=(A+B)x+(-3A+2B).$$

Two polynomials are identical exactly when the coefficients of like powers agree, so

$$A+B=3 \quad \text{and} \quad -3A+2B=-1.$$

Solving the pair gives $A=\frac{7}{5}$ and $B=\frac{8}{5}$. Consequently,

$$\frac{3x-1}{x^{2}-x-6}=\frac{3x-1}{(x+2)(x-3)}=\frac{7/5}{x+2}+\frac{8/5}{x-3},$$

and

$$\int\frac{3x-1}{x^{2}-x-6}\,dx=\frac{7}{5}\int\frac{dx}{x+2}+\frac{8}{5}\int\frac{dx}{x-3}=\frac{7}{5}\ln|x+2|+\frac{8}{5}\ln|x-3|+C.$$