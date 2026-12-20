---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q386"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 386
question_label: "13.3 Exercise 41"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q386.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 699)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate $\displaystyle\iint_{S}(x^{2}+x^{4}y)\,dA$, where $S=\{(x,y):1\le x^{2}+y^{2}\le 4\}$. Hint: Use symmetry to reduce the problem to evaluating
$$4\left[\iint_{S_1}x^{2}\,dA+\iint_{S_2}x^{2}\,dA\right],$$
where $S_1$ and $S_2$ are as in Figure 18.

## Hint

The annulus is symmetric in both axes. The term $x^{4}y$ is odd in $y$, and $x^{2}$ is even.

## Solution

The annulus is symmetric about both axes. The term $x^{4}y$ is odd in $y$, so its integral vanishes. For $x^{2}$, the four quadrants contribute equally, so the integral is four times the first-quadrant part (Figure 18 splits it into the quarter disk $S_1$, $0\le r\le 1$, and the quarter annulus $S_2$, $1\le r\le 2$):
$$\iint_{S}(x^{2}+x^{4}y)\,dA=4\left[\iint_{S_1}x^{2}\,dA+\iint_{S_2}x^{2}\,dA\right].$$
In polar coordinates $x^{2}dA=(r^{2}\cos^{2}\theta)r\,dr\,d\theta$, hence
$$=4\int_{0}^{\pi/2}\cos^{2}\theta\,d\theta\left(\int_{0}^{1}r^{3}dr+\int_{1}^{2}r^{3}dr\right)=4\cdot\frac{\pi}{4}\cdot\frac{15}{4}=\frac{15\pi}{4}.$$
