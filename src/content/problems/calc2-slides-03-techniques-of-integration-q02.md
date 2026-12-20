---
id: "calc2-slides-03-techniques-of-integration-q02"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 03-Techniques of Integration"
paper_slug: "calc2-slides-03-techniques-of-integration"
question_number: 2
question_label: "Example 6 (Section 7.1)"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-03-techniques-of-integration-q02.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/03-Techniques of Integration.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Find $\int \frac{a^{\tan t}}{\cos^{2} t}\,dt$.

## Hint

Rewrite $\frac{1}{\cos^{2} t}$ as $\sec^{2} t$ and substitute $u=\tan t$.

## Solution

Since $\frac{1}{\cos^{2} t}=\sec^{2} t$, the integral is $\int a^{\tan t}\sec^{2} t\,dt$. Let $u=\tan t$, so $du=\sec^{2} t\,dt$. Then

$$\int a^{\tan t}\sec^{2} t\,dt=\int a^{u}\,du=\frac{a^{u}}{\ln a}+C=\frac{a^{\tan t}}{\ln a}+C,$$

with $a>0$ and $a\neq 1$.