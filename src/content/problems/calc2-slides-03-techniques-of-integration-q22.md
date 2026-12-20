---
id: "calc2-slides-03-techniques-of-integration-q22"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 03-Techniques of Integration"
paper_slug: "calc2-slides-03-techniques-of-integration"
question_number: 22
question_label: "Example 5 (Section 7.5)"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-03-techniques-of-integration-q22.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/03-Techniques of Integration.pdf (p. 38)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Repeated Linear Factors Find $\int \frac{x}{(x-3)^{2}}\,dx$.

## Hint

For a repeated linear factor use $\frac{x}{(x-3)^{2}}=\frac{A}{x-3}+\frac{B}{(x-3)^{2}}$. Clearing fractions and substituting $x=3$ gives $B$ immediately.

## Solution

Because the denominator has a repeated factor, the decomposition takes the form

$$\frac{x}{(x-3)^{2}}=\frac{A}{x-3}+\frac{B}{(x-3)^{2}}.$$

Clearing the fractions gives

$$x=A(x-3)+B.$$

Substituting $x=3$ gives $B=3$, and substituting $x=0$ gives $0=-3A+B$, hence $A=1$. Integrating term by term,

$$\int\frac{x}{(x-3)^{2}}\,dx=\int\frac{dx}{x-3}+3\int\frac{dx}{(x-3)^{2}}=\ln|x-3|-\frac{3}{x-3}+C.$$