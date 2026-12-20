---
id: "calc2-slides-03-techniques-of-integration-q12"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 03-Techniques of Integration"
paper_slug: "calc2-slides-03-techniques-of-integration"
question_number: 12
question_label: "Example 8 (Section 7.3)"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-03-techniques-of-integration-q12.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/03-Techniques of Integration.pdf (p. 23)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Find $\int \cot^{4} x\,dx$.

## Hint

Write $\cot^{4} x=\cot^{2} x(\csc^{2} x-1)$ since $\csc^{2} x=1+\cot^{2} x$, then use $d(\cot x)=-\csc^{2} x\,dx$ on the first piece and $\csc^{2} x=1+\cot^{2} x$ on the second.

## Solution

Use $\cot^{2} x=\csc^{2} x-1$:

$$\int \cot^{4} x\,dx=\int \cot^{2} x(\csc^{2} x-1)\,dx=\int \cot^{2} x\csc^{2} x\,dx-\int \cot^{2} x\,dx.$$

For the first integral, let $u=\cot x$, $du=-\csc^{2} x\,dx$, giving $-\frac{\cot^{3} x}{3}$. For the second, use $\cot^{2} x=\csc^{2} x-1$:

$$\int \cot^{2} x\,dx=\int (\csc^{2} x-1)\,dx=-\cot x-x.$$

Therefore

$$\int \cot^{4} x\,dx=-\frac{1}{3}\cot^{3} x+\cot x+x+C.$$