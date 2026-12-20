---
id: "calc2-slides-03-techniques-of-integration-q08"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 03-Techniques of Integration"
paper_slug: "calc2-slides-03-techniques-of-integration"
question_number: 8
question_label: "Example 2 (Section 7.3)"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-03-techniques-of-integration-q08.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/03-Techniques of Integration.pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

(n Even) Find $\int \sin^{2} x\,dx$ and $\int \cos^{4} x\,dx$.

## Hint

Lower the powers with the half-angle identities $\sin^{2} x=\frac{1-\cos 2x}{2}$ and $\cos^{2} x=\frac{1+\cos 2x}{2}$, applying the second one twice for $\cos^{4} x$.

## Solution

For $\int \sin^{2} x\,dx$, substitute $\sin^{2} x=\frac{1-\cos 2x}{2}$:

$$\int \sin^{2} x\,dx=\frac{1}{2}\int dx-\frac{1}{4}\int \cos 2x\,(2\,dx)=\frac{1}{2}x-\frac{1}{4}\sin 2x+C.$$

For $\int \cos^{4} x\,dx$, write $\cos^{4} x=\left(\frac{1+\cos 2x}{2}\right)^{2}$:

$$\int \cos^{4} x\,dx=\frac{1}{4}\int (1+2\cos 2x+\cos^{2} 2x)\,dx.$$

With $\cos^{2} 2x=\frac{1+\cos 4x}{2}$,

$$\int \cos^{4} x\,dx=\frac{1}{4}\int dx+\frac{1}{4}\int \cos 2x\,(2\,dx)+\frac{1}{8}\int (1+\cos 4x)\,dx=\frac{3}{8}\int dx+\frac{1}{4}\int \cos 2x\,(2\,dx)+\frac{1}{32}\int \cos 4x\,(4\,dx),$$

so

$$\int \cos^{4} x\,dx=\frac{3}{8}x+\frac{1}{4}\sin 2x+\frac{1}{32}\sin 4x+C.$$