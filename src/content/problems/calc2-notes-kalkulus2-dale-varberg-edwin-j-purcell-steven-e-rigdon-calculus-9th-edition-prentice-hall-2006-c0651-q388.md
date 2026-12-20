---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q388"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 388
question_label: "13.3 Exercise 43"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q388.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 699)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate $\displaystyle\iint_{S}\sin(y^{3})\,dA$, where $S$ is the region bounded by $y=\sqrt{x}$, $y=2$, and $x=0$. Hint: If one order of integration does not work, try the other.

## Hint

Integrate in $x$ first: for $0\le y\le 2$, $0\le x\le y^{2}$.

## Solution

The region is $0\le y\le 2$, $0\le x\le y^{2}$. Integrating in $x$ first,
$$\iint_{S}\sin(y^{3})\,dA=\int_{0}^{2}\int_{0}^{y^{2}}\sin(y^{3})\,dx\,dy=\int_{0}^{2}y^{2}\sin(y^{3})\,dy=\left[-\frac{\cos(y^{3})}{3}\right]_{0}^{2}=\frac{1-\cos 8}{3}.$$
