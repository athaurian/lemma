---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q42"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 3
question_label: "13.5 Exercise 3"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q42.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 708)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, find the mass $m$ and center of mass $(\bar{x},\bar{y})$ of the lamina bounded by the given curves and with the indicated density.

$y=0$, $y=\sin x$, $0\le x\le\pi$; $\delta(x,y)=y$

## Hint

Use $m=\int_0^\pi\int_0^{\sin x}y\,dy\,dx$ and $\int_0^\pi x\sin^2x\,dx=\frac{\pi^2}{4}$ (symmetry about $\pi/2$).

## Solution

$$m=\int_0^\pi\int_0^{\sin x}y\,dy\,dx = \frac{1}{2}\int_0^\pi\sin^2x\,dx = \frac{\pi}{4}$$ $$M_y=\frac{1}{2}\int_0^\pi x\sin^2x\,dx = \frac{\pi}{4}\cdot\frac{\pi}{2} = \frac{\pi^2}{8} \qquad (\text{by symmetry about } x=\pi/2)$$ $$M_x=\int_0^\pi\int_0^{\sin x}y^2\,dy\,dx = \frac{1}{3}\int_0^\pi\sin^3x\,dx = \frac{4}{9}$$ $$\bar{x}=\frac{\pi}{2}, \qquad \bar{y}=\frac{4/9}{\pi/4}=\boxed{\frac{16}{9\pi}}$$
