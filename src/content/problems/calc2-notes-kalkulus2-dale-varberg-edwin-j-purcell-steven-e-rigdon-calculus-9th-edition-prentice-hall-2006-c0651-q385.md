---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q385"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 385
question_label: "13.3 Exercise 40"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q385.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 699)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate $\displaystyle\iint_{S}xy\,dA$, where $S$ is the region in Figure 17.

## Hint

In Figure 17 the region lies between the line $y=2-x$ and the parabola $y=x^{2}$, above the line $y=1/2$.

## Solution

In Figure 17 the region is bounded above by $y=2-x$, below by the parabola $y=x^{2}$ where that lies above $y=1/2$, and by $y=1/2$ elsewhere. The line and parabola meet at $x=-2$ and $x=1$, and the parabola crosses $y=1/2$ at $x=\pm1/\sqrt{2}$. Thus
$$\iint_{S}xy\,dA=\int_{-2}^{-1/\sqrt{2}}\int_{x^{2}}^{2-x}xy\,dy\,dx+\int_{-1/\sqrt{2}}^{1}\int_{1/2}^{2-x}xy\,dy\,dx=-\frac{67}{12}.$$
