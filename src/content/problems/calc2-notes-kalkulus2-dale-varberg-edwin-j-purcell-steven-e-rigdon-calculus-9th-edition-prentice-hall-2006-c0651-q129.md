---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q129"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 129
question_label: "12.8 Exercise 29"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q129.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 674)"
rubric_files: []
has_diagram: false
---

## Problem

29. Find the maximum and minimum values of $z=y^{2}-x^{2}$ (Figure 2) on the closed triangle with vertices $(0,0)$, $(1,2)$, and $(2,-2)$.

## Hint

The interior critical point $(0,0)$ is a saddle. Optimize along each of the three edges and compare the endpoints.

## Solution

$z_x=-2x$ and $z_y=2y$. The only interior critical point is $(0,0)$ and $z_{xx}z_{yy}-z_{xy}^{2}=-4<0$ makes it a saddle. The extrema lie on the boundary.

- Edge from $(0,0)$ to $(1,2)$: $y=2x$ with $0\le x\le 1$, so $z=3x^{2}$, ranging from $0$ to $3$.
- Edge from $(2,-2)$ to $(0,0)$: $y=-x$ with $0\le x\le 2$, so $z=0$.
- Edge from $(1,2)$ to $(2,-2)$: $x=1+u$ and $y=2-4u$ with $0\le u\le 1$.

On the last edge,
$$z=(2-4u)^{2}-(1+u)^{2}=3-18u+15u^{2},$$
and $z'=-18+30u$ vanishes at $u=\frac35$, where $z=3-\frac{54}{5}+\frac{27}{5}=-\frac{12}{5}$. The endpoints give $z=3$ at $u=0$ and $z=0$ at $u=1$.

The **maximum is $3$**, at $(1,2)$, and the **minimum is $-\frac{12}{5}$**, at $\left(\frac85,-\frac25\right)$.
