---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q173"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 173
question_label: "12.9 Exercise 19"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q173.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 681)"
rubric_files: []
references:
  - kind: "problem"
    label: "Problem 40"
    id: null
    source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
    page: 674
    excerpt: "A wire of length $k$ is to be cut into (at most) three pieces to form a circle and two squares, any of which may be degenerate. How should this be done to maximize and minimize the area thus enclosed? Hint: Reduce the problem to that of optimizing $x^{2}+y^{2}+z^{2}$ on the part of the plane $2\\sqrt{\\pi}\\,x+4y+4z=k$ in the first octant. Then reason geometrically."
has_diagram: false
---

## Problem

In Problems 13-20, use the method of Lagrange multipliers to solve these problems from Section 12.8.

19. Problem 40 (minimum only)

## Hint

This is the minimum part of Problem 40 of Section 12.8: minimize $x^{2}+y^{2}+z^{2}$ subject to $2\sqrt{\pi}\,x+4y+4z=k$ in the first octant. Note that $x=\sqrt\pi\,r$ for the circle and $y$, $z$ are the square sides.

## Solution

With $x=\sqrt\pi\,r$, $y=s_1$, $z=s_2$, the area is $x^{2}+y^{2}+z^{2}$ and the wire length is $2\sqrt{\pi}\,x+4y+4z=k$.

Lagrange's equations:
$$2x=2\sqrt\pi\lambda,\qquad 2y=4\lambda,\qquad 2z=4\lambda,$$
so $x=\sqrt\pi\lambda$ and $y=z=2\lambda$. The constraint gives
$$2\pi\lambda+8\lambda+8\lambda=2(\pi+8)\lambda=k,$$
so $\lambda=\frac{k}{2(\pi+8)}$, and
$$r=\lambda=\frac{k}{2(\pi+8)},\qquad s_1=s_2=2\lambda=\frac{k}{\pi+8}.$$
The minimum area is
$$x^{2}+y^{2}+z^{2}=\lambda^{2}(\pi+4+4)=\frac{k^{2}}{4(\pi+8)}.$$
