---
id: "calc2-slides-03-techniques-of-integration-q05"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 03-Techniques of Integration"
paper_slug: "calc2-slides-03-techniques-of-integration"
question_number: 5
question_label: "Example 2 (Section 7.2)"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-03-techniques-of-integration-q05.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/03-Techniques of Integration.pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Find $\int_{1}^{2} \ln x\,dx$.

## Hint

Use integration by parts with $u=\ln x$ and $dv=dx$.

## Solution

Take $u=\ln x$ and $dv=dx$. Then $du=\frac{1}{x}\,dx$ and $v=x$, so

$$\int_{1}^{2}\ln x\,dx=\left[x\ln x\right]_{1}^{2}-\int_{1}^{2} x\cdot\frac{1}{x}\,dx=2\ln 2-\int_{1}^{2} dx=2\ln 2-1\approx 0.386.$$

The boundary term at $x=1$ is zero because $\ln 1=0$.