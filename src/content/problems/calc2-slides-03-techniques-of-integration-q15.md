---
id: "calc2-slides-03-techniques-of-integration-q15"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 03-Techniques of Integration"
paper_slug: "calc2-slides-03-techniques-of-integration"
question_number: 15
question_label: "Example 1 (Section 7.4)"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-03-techniques-of-integration-q15.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/03-Techniques of Integration.pdf (p. 27)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Find $\int \frac{dx}{x-\sqrt{x}}$.

## Hint

Rationalize with $u=\sqrt{x}$. Then $x=u^{2}$ and $dx=2u\,du$.

## Solution

Let $u=\sqrt{x}$, so $x=u^{2}$ and $dx=2u\,du$. Then

$$\int \frac{dx}{x-\sqrt{x}}=\int\frac{2u\,du}{u^{2}-u}=2\int\frac{du}{u-1}=2\ln|u-1|+C,$$

that is,

$$\int \frac{dx}{x-\sqrt{x}}=2\ln|\sqrt{x}-1|+C.$$