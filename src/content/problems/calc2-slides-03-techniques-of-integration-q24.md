---
id: "calc2-slides-03-techniques-of-integration-q24"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 03-Techniques of Integration"
paper_slug: "calc2-slides-03-techniques-of-integration"
question_number: 24
question_label: "Example 8 (Section 7.5)"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-03-techniques-of-integration-q24.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/03-Techniques of Integration.pdf (p. 40)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

A Repeated Quadratic Factor Find $\int \frac{6x^{2}-15x+22}{(x+3)(x^{2}+2)^{2}}\,dx$.

## Hint

Because the factor $(x^{2}+2)$ appears squared, the decomposition has the terms $\frac{Bx+C}{x^{2}+2}$ and $\frac{Dx+E}{(x^{2}+2)^{2}}$ in addition to $\frac{A}{x+3}$. After clearing the fractions, separate the resulting integrals into a logarithmic part and an arctangent part.

## Solution

The appropriate decomposition is

$$\frac{6x^{2}-15x+22}{(x+3)(x^{2}+2)^{2}}=\frac{A}{x+3}+\frac{Bx+C}{x^{2}+2}+\frac{Dx+E}{(x^{2}+2)^{2}}.$$

Clearing the fractions,

$$6x^{2}-15x+22=A(x^{2}+2)^{2}+(Bx+C)(x+3)(x^{2}+2)+(Dx+E)(x+3).$$

Comparing coefficients (or substituting suitable values of $x$) yields $A=1$, $B=-1$, $C=3$, $D=-5$, and $E=0$. Therefore

$$\int\frac{6x^{2}-15x+22}{(x+3)(x^{2}+2)^{2}}\,dx=\int\frac{dx}{x+3}-\int\frac{x-3}{x^{2}+2}\,dx-5\int\frac{x}{(x^{2}+2)^{2}}\,dx.$$

Split the middle integral and prepare substitutions for the others:

$$=\int\frac{dx}{x+3}-\frac{1}{2}\int\frac{2x}{x^{2}+2}\,dx+3\int\frac{dx}{x^{2}+2}-\frac{5}{2}\int\frac{2x\,dx}{(x^{2}+2)^{2}}.$$

With $w=x^{2}+2$, $dw=2x\,dx$, the second and fourth integrals are $-\frac{1}{2}\ln(x^{2}+2)$ and $\frac{5}{2(x^{2}+2)}$, and $\int\frac{dx}{x^{2}+2}=\frac{1}{\sqrt{2}}\tan^{-1}\left(\frac{x}{\sqrt{2}}\right)$. Hence

$$\int\frac{6x^{2}-15x+22}{(x+3)(x^{2}+2)^{2}}\,dx=\ln|x+3|-\frac{1}{2}\ln(x^{2}+2)+\frac{3}{\sqrt{2}}\tan^{-1}\left(\frac{x}{\sqrt{2}}\right)+\frac{5}{2(x^{2}+2)}+C.$$