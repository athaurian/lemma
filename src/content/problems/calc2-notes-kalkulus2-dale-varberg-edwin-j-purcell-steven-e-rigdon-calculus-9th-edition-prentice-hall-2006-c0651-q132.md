---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q132"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 132
question_label: "12.8 Exercise 32"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q132.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 674)"
rubric_files: []
has_diagram: false
---

## Problem

32. Find the maximum and minimum values of $z=2x^{2}+y^{2}-4x-2y+5$ (Figure 3) on the set bounded by the closed triangle with vertices $(0,0)$, $(4,0)$, and $(0,1)$.

## Hint

The interior critical point $(1,1)$ lies outside the triangle, so the extrema are on the three edges. Check each edge and the vertices.

## Solution

$z_x=4x-4$ and $z_y=2y-2$, so $(1,1)$ is the only critical point. It is not in the triangle, whose hypotenuse is $\frac{x}{4}+y=1$ (because $\frac14+1>1$).

The triangle has three edges:

- $y=0$ with $0\le x\le 4$: here $z=2x^{2}-4x+5$, whose vertex is at $x=1$ with $z=3$, while the endpoints give $z=5$ and $z=21$.
- $x=0$ with $0\le y\le 1$: here $z=y^{2}-2y+5=(y-1)^{2}+4$, ranging from $5$ at $y=0$ to $4$ at $y=1$.
- The hypotenuse: $y=1-\frac{x}{4}$ with $0\le x\le 4$.

On the hypotenuse,
$$z=2x^{2}+\left(1-\frac{x}{4}\right)^{2}-4x-2\left(1-\frac{x}{4}\right)+5=\frac{33}{16}x^{2}-4x+4,$$
and the derivative $\frac{33}{8}x-4$ vanishes at $x=\frac{32}{33}$, where
$$z=\frac{33}{16}\cdot\frac{1024}{1089}-\frac{128}{33}+4=\frac{64}{33}-\frac{128}{33}+\frac{132}{33}=\frac{68}{33}.$$
The endpoints of this edge give $z=4$ at $(0,1)$ and $z=21$ at $(4,0)$.

Comparing $3$, $4$, $21$ and $\frac{68}{33}\approx 2.06$, the **maximum is $21$**, at $(4,0)$, and the **minimum is $\frac{68}{33}$**, at $\left(\frac{32}{33},\frac{25}{33}\right)$.
