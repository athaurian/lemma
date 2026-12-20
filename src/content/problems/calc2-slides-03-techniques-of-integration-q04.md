---
id: "calc2-slides-03-techniques-of-integration-q04"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 03-Techniques of Integration"
paper_slug: "calc2-slides-03-techniques-of-integration"
question_number: 4
question_label: "Example 1 (Section 7.2)"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-03-techniques-of-integration-q04.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/03-Techniques of Integration.pdf (pp. 10-11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
  - "The example spans two slides: page 10 gives the successful choice of u and dv, and page 11 shows the unsuccessful alternative."
---

## Problem

Find $\int x\cos x\,dx$.

## Hint

Use integration by parts with $u=x$ and $dv=\cos x\,dx$.

## Solution

Take $u=x$ and $dv=\cos x\,dx$. Then $du=dx$ and $v=\sin x$ (the arbitrary constant can be omitted at this stage). Integration by parts, $\int u\,dv=uv-\int v\,du$, gives

$$\int x\cos x\,dx=x\sin x-\int \sin x\,dx=x\sin x+\cos x+C.$$

The opposite choice $u=\cos x$, $dv=x\,dx$ gives $du=-\sin x\,dx$ and $v=\frac{x^{2}}{2}$, so

$$\int x\cos x\,dx=\frac{x^{2}}{2}\cos x+\frac{1}{2}\int x^{2}\sin x\,dx,$$

which is correct but not helpful, because the new integral is more complicated than the original. Choosing $u$ as the factor that simplifies when differentiated is what makes the method work.