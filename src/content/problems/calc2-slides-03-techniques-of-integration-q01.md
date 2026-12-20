---
id: "calc2-slides-03-techniques-of-integration-q01"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 03-Techniques of Integration"
paper_slug: "calc2-slides-03-techniques-of-integration"
question_number: 1
question_label: "Example 2 (Section 7.1)"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-03-techniques-of-integration-q01.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/03-Techniques of Integration.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Find $\int \frac{3}{\sqrt{5-9x^{2}}}\,dx$.

## Hint

Match the integrand to the standard form $\int \frac{du}{\sqrt{a^{2}-u^{2}}}=\sin^{-1}\left(\frac{u}{a}\right)+C$ by taking $u=3x$.

## Solution

The integrand has the shape of the standard form $\int \frac{du}{\sqrt{a^{2}-u^{2}}}$ with $a^{2}=5$ and $u^{2}=9x^{2}$, so $a=\sqrt{5}$ and $u=3x$, which gives $du=3\,dx$. Therefore

$$\int \frac{3\,dx}{\sqrt{5-9x^{2}}}=\int \frac{du}{\sqrt{5-u^{2}}}=\sin^{-1}\left(\frac{u}{\sqrt{5}}\right)+C=\sin^{-1}\left(\frac{3x}{\sqrt{5}}\right)+C.$$

Differentiating the answer recovers the integrand on $|x|<\frac{\sqrt{5}}{3}$:

$$\frac{d}{dx}\sin^{-1}\left(\frac{3x}{\sqrt{5}}\right)=\frac{3/\sqrt{5}}{\sqrt{1-9x^{2}/5}}=\frac{3}{\sqrt{5-9x^{2}}}.$$