---
id: "calc2-slides-03-techniques-of-integration-q06"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 03-Techniques of Integration"
paper_slug: "calc2-slides-03-techniques-of-integration"
question_number: 6
question_label: "Example 7 (Section 7.2)"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-03-techniques-of-integration-q06.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/03-Techniques of Integration.pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Derive a reduction formula for $\int \sin^{n} x\,dx$.

## Hint

Apply integration by parts with $u=\sin^{n-1} x$ and $dv=\sin x\,dx$, then use $\cos^{2} x=1-\sin^{2} x$ and solve for the original integral.

## Solution

Let $u=\sin^{n-1} x$ and $dv=\sin x\,dx$. Then

$$du=(n-1)\sin^{n-2} x\cos x\,dx \quad \text{and} \quad v=-\cos x,$$

so integration by parts gives

$$\int \sin^{n} x\,dx=-\sin^{n-1} x\cos x+(n-1)\int \sin^{n-2} x\cos^{2} x\,dx.$$

Replacing $\cos^{2} x$ by $1-\sin^{2} x$ in the last integral,

$$\int \sin^{n} x\,dx=-\sin^{n-1} x\cos x+(n-1)\int \sin^{n-2} x\,dx-(n-1)\int \sin^{n} x\,dx.$$

Move the last term to the left side, where the integral appears with coefficient $1+(n-1)=n$:

$$n\int \sin^{n} x\,dx=-\sin^{n-1} x\cos x+(n-1)\int \sin^{n-2} x\,dx.$$

Dividing by $n$ gives the reduction formula, valid for $n\ge 2$:

$$\int \sin^{n} x\,dx=-\frac{\sin^{n-1} x\cos x}{n}+\frac{n-1}{n}\int \sin^{n-2} x\,dx.$$