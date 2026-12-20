---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q161"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 161
question_label: "12.9 Exercise 7"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q161.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 680)"
rubric_files: []
has_diagram: false
---

## Problem

7. What are the dimensions of the rectangular box, open at the top, that has maximum volume when the surface area is 48?

## Hint

Maximize $V=xyh$ subject to $xy+2xh+2yh=48$. The Lagrange equations give $x=y$ and $x=2h$.

## Solution

Maximize $V=xyh$ subject to $g=xy+2xh+2yh=48$. With $\nabla V=\lambda\nabla g$:
$$yh=\lambda(y+2h),\qquad xh=\lambda(x+2h),\qquad xy=\lambda(2x+2y).$$
The first two equations give $x(y+2h)=y(x+2h)$, so $x=y=s$. Then the third gives $s^{2}=4\lambda s$, so $\lambda=\frac{s}{4}$, and the second gives
$$sh=\frac{s}{4}(s+2h)\ \Longrightarrow\ 4h=s+2h\ \Longrightarrow\ s=2h.$$
The constraint reads $s^{2}+4sh=48$, that is $4h^{2}+8h^{2}=12h^{2}=48$, so $h=2$ and $s=4$.

The box is **$4$ by $4$ by $2$**, with maximum volume $32$.
