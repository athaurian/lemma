---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q125"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 125
question_label: "12.8 Exercise 25"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q125.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 673)"
rubric_files: []
has_diagram: false
---

## Problem

25. An open gutter with cross section in the form of a trapezoid with equal base angles is to be made by bending up equal strips along both sides of a long piece of metal 12 inches wide. Find the base angles and the width of the sides for maximum carrying capacity.

## Hint

If each side has width $s$ and makes angle $\theta$ with the base, the cross-sectional area is $A=s\sin\theta\,(12-2s+s\cos\theta)$. Set both partial derivatives to zero.

## Solution

The cross section is a trapezoid. Its bottom is $12-2s$, each leg is $s$, at base angle $\theta$, so the height is $s\sin\theta$ and the top is $12-2s+2s\cos\theta$. The carrying capacity is proportional to the area
$$A=\frac{(12-2s)+(12-2s+2s\cos\theta)}{2}\,s\sin\theta=s\sin\theta\,(12-2s+s\cos\theta).$$

The partial derivatives are
$$A_s=\sin\theta\,(12-4s+2s\cos\theta),\qquad A_\theta=s\left[\cos\theta(12-2s)+s(2\cos^{2}\theta-1)\right].$$
Setting $A_s=0$ (with $\sin\theta\ne 0$) gives $s(2-\cos\theta)=6$. Substituting $2s=6+s\cos\theta$, that is $12-2s=6-s\cos\theta$, into $A_\theta=0$:
$$\cos\theta\,(6-s\cos\theta)+2s\cos^{2}\theta-s=0\ \Longrightarrow\ 6\cos\theta+s\cos^{2}\theta-s=0\ \Longrightarrow\ s\sin^{2}\theta=6\cos\theta.$$
With $s=\frac{6}{2-\cos\theta}$ this becomes $\frac{6\sin^{2}\theta}{2-\cos\theta}=6\cos\theta$, so
$$1-\cos^{2}\theta=\cos\theta(2-\cos\theta)\ \Longrightarrow\ 1=2\cos\theta\ \Longrightarrow\ \cos\theta=\frac12.$$
Therefore $\theta=\frac{\pi}{3}$, $s=\frac{6}{2-\frac12}=4$ inches, and the bottom is $12-2\cdot 4=4$ inches.

The side strips are **$4$ inches wide**, the base angles are **$\pi/3$**, and the maximum area is $A=4\cdot\frac{\sqrt3}{2}\cdot(12-8+2)=12\sqrt3$ square inches.
