---
id: "calc2-slides-03-techniques-of-integration-q13"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 03-Techniques of Integration"
paper_slug: "calc2-slides-03-techniques-of-integration"
question_number: 13
question_label: "Example 10 (Section 7.3)"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-03-techniques-of-integration-q13.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/03-Techniques of Integration.pdf (p. 24)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

(n Even, m Any Number) Find $\int \tan^{-3/2} x\sec^{4} x\,dx$.

## Hint

The power of secant is even, so reserve $\sec^{2} x\,dx$ for $du$ and rewrite the remaining $\sec^{2} x$ as $1+\tan^{2} x$, then substitute $u=\tan x$.

## Solution

Write $\sec^{4} x=(1+\tan^{2} x)\sec^{2} x$:

$$\int \tan^{-3/2} x\sec^{4} x\,dx=\int \tan^{-3/2} x(1+\tan^{2} x)\sec^{2} x\,dx=\int \tan^{-3/2} x\sec^{2} x\,dx+\int \tan^{1/2} x\sec^{2} x\,dx.$$

With $u=\tan x$ and $du=\sec^{2} x\,dx$,

$$\int \tan^{-3/2} x\sec^{4} x\,dx=\int u^{-3/2}\,du+\int u^{1/2}\,du=-2u^{-1/2}+\frac{2}{3}u^{3/2}+C,$$

so

$$\int \tan^{-3/2} x\sec^{4} x\,dx=-2\tan^{-1/2} x+\frac{2}{3}\tan^{3/2} x+C.$$