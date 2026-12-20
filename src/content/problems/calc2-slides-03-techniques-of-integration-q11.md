---
id: "calc2-slides-03-techniques-of-integration-q11"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 03-Techniques of Integration"
paper_slug: "calc2-slides-03-techniques-of-integration"
question_number: 11
question_label: "Example 5 (Section 7.3)"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-03-techniques-of-integration-q11.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/03-Techniques of Integration.pdf (p. 22)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Find $\int \sin 2x\cos 3x\,dx$.

## Hint

Use the product identity $\sin m x\cos n x=\frac{1}{2}[\sin(m+n)x+\sin(m-n)x]$ with $m=2$ and $n=3$.

## Solution

Applying the product identity with $m=2$ and $n=3$,

$$\int \sin 2x\cos 3x\,dx=\frac{1}{2}\int [\sin 5x+\sin(-x)]\,dx=\frac{1}{10}\int \sin 5x\,(5\,dx)-\frac{1}{2}\int \sin x\,dx.$$

Since $\sin(-x)=-\sin x$,

$$\int \sin 2x\cos 3x\,dx=-\frac{1}{10}\cos 5x+\frac{1}{2}\cos x+C.$$