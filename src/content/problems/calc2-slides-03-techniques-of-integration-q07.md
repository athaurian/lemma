---
id: "calc2-slides-03-techniques-of-integration-q07"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 03-Techniques of Integration"
paper_slug: "calc2-slides-03-techniques-of-integration"
question_number: 7
question_label: "Example 1 (Section 7.3)"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-03-techniques-of-integration-q07.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/03-Techniques of Integration.pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

(n Odd) Find $\int \sin^{5} x\,dx$.

## Hint

Split off one factor of $\sin x$, convert the remaining even power with $\sin^{2} x=1-\cos^{2} x$, and substitute $u=\cos x$.

## Solution

Write $\sin^{5} x=\sin^{4} x\sin x=(1-\cos^{2} x)^{2}\sin x$, so

$$\int \sin^{5} x\,dx=\int (1-2\cos^{2} x+\cos^{4} x)\sin x\,dx.$$

With $u=\cos x$ and $du=-\sin x\,dx$,

$$\int \sin^{5} x\,dx=-\int (1-2u^{2}+u^{4})\,du=-u+\frac{2}{3}u^{3}-\frac{1}{5}u^{5}+C,$$

that is,

$$\int \sin^{5} x\,dx=-\cos x+\frac{2}{3}\cos^{3} x-\frac{1}{5}\cos^{5} x+C.$$