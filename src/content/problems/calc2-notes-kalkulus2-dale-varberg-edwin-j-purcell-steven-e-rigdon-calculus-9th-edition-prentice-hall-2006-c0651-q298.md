---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q298"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps131"
question_number: 298
question_label: "13.1 Exercise 26"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q298.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 689)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate $\displaystyle\iint_{R}x\cos^{2}(xy)\,dA$, where $R$ is the rectangle of Figure 8. Hint: Does the graph of the integrand have any kind of symmetry?

## Hint

The rectangle $R=[-2,2]\times[0,3]$ is symmetric about the $y$-axis, while the integrand is odd in $x$.

## Solution

Figure 8 shows $R=[-2,2]\times[0,3]$, symmetric under $x\mapsto -x$. The integrand $f(x,y)=x\cos^{2}(xy)$ satisfies
$$f(-x,y)=-x\cos^{2}(xy)=-f(x,y),$$
so it is odd in $x$. For every fixed $y$,
$$\int_{-2}^{2}x\cos^{2}(xy)\,dx=0,$$
because the integral of an odd function over a symmetric interval vanishes. Hence
$$\iint_{R}x\cos^{2}(xy)\,dA=\int_{0}^{3}\left(\int_{-2}^{2}x\cos^{2}(xy)\,dx\right)dy=0.$$
