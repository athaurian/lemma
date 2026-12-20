---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q59"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 26
question_label: "13.5 Exercise 26"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q59.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 709)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider the lamina $S$ of constant density $k$ bounded by the cardioid $r=a(1+\sin\theta)$, as shown in Figure 7. Find its center of mass and moment of inertia with respect to the $x$-axis. Hint: Problem 7 of Section 10.7 suggests the useful fact that $S$ has area $3\pi a^2/2$; also, Formula 113 at the back of the book may prove helpful.

## Hint

Use $\bar{y}=\frac{1}{A}\iint y\,dA$ and $I_x=k\iint y^2\,dA$ in polar coordinates, with the given area $3\pi a^2/2$.

## Solution

The cardioid is swept for $0\le\theta\le 2\pi$ and is symmetric about the $y$-axis, so $\bar{x}=0$. With $A=\frac{3\pi a^2}{2}$, $$\bar{y}=\frac{1}{A}\int_0^{2\pi}\int_0^{a(1+\sin\theta)} r^2\sin\theta\,dr\,d\theta = \frac{a^3}{3A}\int_0^{2\pi}\sin\theta(1+\sin\theta)^3\,d\theta = \frac{a^3}{3A}\cdot\frac{15\pi}{4} = \boxed{\frac{5a}{6}}$$ $$I_x=k\int_0^{2\pi}\int_0^{a(1+\sin\theta)} r^3\sin^2\theta\,dr\,d\theta = \frac{ka^4}{4}\int_0^{2\pi}\sin^2\theta(1+\sin\theta)^4\,d\theta = \boxed{\frac{49\pi k a^4}{32}}$$
