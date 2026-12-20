---
id: "calc2-slides-03-techniques-of-integration-q14"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 03-Techniques of Integration"
paper_slug: "calc2-slides-03-techniques-of-integration"
question_number: 14
question_label: "Example 11 (Section 7.3)"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-03-techniques-of-integration-q14.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/03-Techniques of Integration.pdf (p. 25)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

(m Odd, n Any Number) Find $\int \tan^{3} x\sec^{-1/2} x\,dx$.

## Hint

The power of tangent is odd. Keep $\sec x\tan x\,dx$ for $du$ and rewrite $\tan^{2} x=\sec^{2} x-1$. Then substitute $u=\sec x$.

## Solution

Peel off one factor of $\sec x\tan x$ and use $\tan^{2} x=\sec^{2} x-1$:

$$\int \tan^{3} x\sec^{-1/2} x\,dx=\int (\tan^{2} x)(\sec^{-3/2} x)(\sec x\tan x\,dx)=\int (\sec^{2} x-1)\sec^{-3/2} x(\sec x\tan x\,dx).$$

With $u=\sec x$ and $du=\sec x\tan x\,dx$,

$$\int \tan^{3} x\sec^{-1/2} x\,dx=\int (u^{2}-1)u^{-3/2}\,du=\int (u^{1/2}-u^{-3/2})\,du=\frac{2}{3}u^{3/2}+2u^{-1/2}+C,$$

so

$$\int \tan^{3} x\sec^{-1/2} x\,dx=\frac{2}{3}\sec^{3/2} x+2\sec^{-1/2} x+C.$$