---
id: "calc2-slides-03-techniques-of-integration-q09"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 03-Techniques of Integration"
paper_slug: "calc2-slides-03-techniques-of-integration"
question_number: 9
question_label: "Example 3 (Section 7.3)"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-03-techniques-of-integration-q09.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/03-Techniques of Integration.pdf (p. 19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

(m or n Odd) Find $\int \sin^{3} x\cos^{-4} x\,dx$.

## Hint

The power of sine is odd, so keep one $\sin x$ for $du$ and rewrite $\sin^{2} x=1-\cos^{2} x$, then substitute $u=\cos x$.

## Solution

$$\int \sin^{3} x\cos^{-4} x\,dx=\int (1-\cos^{2} x)(\cos^{-4} x)(\sin x\,dx).$$

With $u=\cos x$ and $du=-\sin x\,dx$,

$$\int \sin^{3} x\cos^{-4} x\,dx=-\int (u^{-4}-u^{-2})\,du=-\left(\frac{u^{-3}}{-3}-\frac{u^{-1}}{-1}\right)+C,$$

so

$$\int \sin^{3} x\cos^{-4} x\,dx=\frac{1}{3}\sec^{3} x-\sec x+C.$$