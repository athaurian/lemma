---
id: "calc2-slides-03-techniques-of-integration-q10"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 03-Techniques of Integration"
paper_slug: "calc2-slides-03-techniques-of-integration"
question_number: 10
question_label: "Example 4 (Section 7.3)"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-03-techniques-of-integration-q10.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/03-Techniques of Integration.pdf (p. 20)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

(Both m and n Even) Find $\int \sin^{2} x\cos^{4} x\,dx$.

## Hint

Both powers are even, so use the half-angle identities. After expanding, reduce $\cos^{2} 2x$ again and keep a $\sin^{2} 2x\cos 2x$ term for a substitution.

## Solution

Use $\sin^{2} x=\frac{1-\cos 2x}{2}$ and $\cos^{2} x=\frac{1+\cos 2x}{2}$:

$$\int \sin^{2} x\cos^{4} x\,dx=\int\left(\frac{1-\cos 2x}{2}\right)\left(\frac{1+\cos 2x}{2}\right)^{2}dx=\frac{1}{8}\int (1+\cos 2x-\cos^{2} 2x-\cos^{3} 2x)\,dx.$$

Using $\cos^{2} 2x=\frac{1}{2}(1+\cos 4x)$ and $\cos^{3} 2x=(1-\sin^{2} 2x)\cos 2x$, the integrand becomes

$$\frac{1}{8}\left[1+\cos 2x-\frac{1}{2}(1+\cos 4x)-(1-\sin^{2} 2x)\cos 2x\right]=\frac{1}{8}\left[\frac{1}{2}-\frac{1}{2}\cos 4x+\sin^{2} 2x\cos 2x\right].$$

Therefore

$$\int \sin^{2} x\cos^{4} x\,dx=\frac{1}{8}\left[\int\frac{1}{2}dx-\frac{1}{8}\int\cos 4x\,(4\,dx)+\frac{1}{2}\int\sin^{2} 2x\,(2\cos 2x\,dx)\right],$$

and finally

$$\int \sin^{2} x\cos^{4} x\,dx=\frac{1}{8}\left[\frac{1}{2}x-\frac{1}{8}\sin 4x+\frac{1}{6}\sin^{3} 2x\right]+C.$$