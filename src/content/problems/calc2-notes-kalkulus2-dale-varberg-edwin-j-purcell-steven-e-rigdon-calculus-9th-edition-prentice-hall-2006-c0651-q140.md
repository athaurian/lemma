---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q140"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 140
question_label: "12.8 Exercise 40"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q140.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 674)"
rubric_files: []
has_diagram: false
---

## Problem

40. A wire of length $k$ is to be cut into (at most) three pieces to form a circle and two squares, any of which may be degenerate. How should this be done to maximize and minimize the area thus enclosed? Hint: Reduce the problem to that of optimizing $x^{2}+y^{2}+z^{2}$ on the part of the plane $2\sqrt{\pi}\,x+4y+4z=k$ in the first octant. Then reason geometrically.

## Hint

Write the circle radius as $x/\sqrt\pi$ and the square sides as $y$ and $z$. The length constraint is $2\sqrt{\pi}\,x+4y+4z=k$ and the area is $x^{2}+y^{2}+z^{2}$. Minimize by Lagrange multipliers, maximize at a vertex of the triangular region.

## Solution

Let the circle have radius $r$ and the squares have sides $s_1$, $s_2$. The wire gives $2\pi r+4s_1+4s_2=k$, and the area is $\pi r^{2}+s_1^{2}+s_2^{2}$. With
$$x=\sqrt\pi\,r,\qquad y=s_1,\qquad z=s_2,$$
the area is $x^{2}+y^{2}+z^{2}$ and the constraint is
$$2\sqrt{\pi}\,x+4y+4z=k,\qquad x,y,z\ge 0.$$

**Minimum.** Lagrange's equations $2x=2\sqrt\pi\lambda$, $2y=4\lambda$, $2z=4\lambda$ give $x=\sqrt\pi\lambda$ and $y=z=2\lambda$. The constraint gives
$$2\pi\lambda+8\lambda+8\lambda=2(\pi+8)\lambda=k,$$
so $\lambda=\frac{k}{2(\pi+8)}$ and
$$r=\frac{x}{\sqrt\pi}=\lambda=\frac{k}{2(\pi+8)},\qquad s_1=s_2=2\lambda=\frac{k}{\pi+8}.$$
The minimum area is
$$x^{2}+y^{2}+z^{2}=\lambda^{2}(\pi+4+4)=\frac{k^{2}}{4(\pi+8)}.$$

**Maximum.** The region is the triangle with vertices $\left(\frac{k}{2\sqrt\pi},0,0\right)$, $\left(0,\frac{k}{4},0\right)$, $\left(0,0,\frac{k}{4}\right)$. The function $x^{2}+y^{2}+z^{2}$ is convex, so its maximum on a triangle occurs at a vertex. The values are $\frac{k^{2}}{4\pi}$ and $\frac{k^{2}}{16}$ twice, and $\frac{k^{2}}{4\pi}>\frac{k^{2}}{16}$ because $\pi<4$. Hence the maximum is
$$\frac{k^{2}}{4\pi},$$
attained when all the wire goes into the circle, of radius $\frac{k}{2\pi}$.

So the area is **maximized by using the whole wire for the circle** and **minimized by using** $\frac{\pi k}{\pi+8}$ of wire for the circle (radius $\frac{k}{2(\pi+8)}$) and $\frac{4k}{\pi+8}$ for each square (side $\frac{k}{\pi+8}$).
