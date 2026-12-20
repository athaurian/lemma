---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q112"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps146"
question_number: 19
question_label: "14.6 Exercise 19"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q112.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 778)"
rubric_files: []
has_diagram: false
---

## Problem

Calculate $\displaystyle\iint_{\partial S}\mathbf{F}\cdot\mathbf{n}\,dS$ for each of the following. Looked at the right way, all are quite easy and some are even trivial.
(a) $\mathbf{F} = (2x + yz)\mathbf{i} + 3y\mathbf{j} + z^2\mathbf{k}$; $S$ is the solid sphere $x^2 + y^2 + z^2 \le 1$.
(b) $\mathbf{F} = (x^2 + y^2 + z^2)^{5/3}(x\mathbf{i} + y\mathbf{j} + z\mathbf{k})$; $S$ as in part (a).
(c) $\mathbf{F} = x^2\mathbf{i} + y^2\mathbf{j} + z^2\mathbf{k}$; $S$ is the solid sphere $(x - 2)^2 + y^2 + z^2 \le 1$.
(d) $\mathbf{F} = x^2\mathbf{i}$; $S$ is the cube $0 \le x \le 1$, $0 \le y \le 1$, $0 \le z \le 1$.
(e) $\mathbf{F} = (x + z)\mathbf{i} + (y + x)\mathbf{j} + (z + y)\mathbf{k}$; $S$ is the tetrahedron cut from the first octant by the plane $3x + 4y + 2z = 12$.
(f) $\mathbf{F} = x^3\mathbf{i} + y^3\mathbf{j} + z^3\mathbf{k}$; $S$ as in part (a).
(g) $\mathbf{F} = (x\mathbf{i} + y\mathbf{j})\ln(x^2 + y^2)$; $S$ is the solid cylinder $x^2 + y^2 \le 4$, $0 \le z \le 2$.

## Hint

Compute $\operatorname{div}\mathbf{F}$ in each case. Watch for symmetry, constant divergence, and the shifted sphere in (c).

## Solution

(a) $\operatorname{div}\mathbf{F} = 2 + 3 + 2z = 5 + 2z$. The $2z$ term integrates to $0$ over the unit sphere, so the flux is $5\cdot\frac{4\pi}{3} = \frac{20\pi}{3}$.

(b) Here $\mathbf{F} = \rho^{10/3}\mathbf{r}$, so $\operatorname{div}\mathbf{F} = 3\rho^{10/3} + \frac{10}{3}\rho^{10/3} = \frac{19}{3}\rho^{10/3}$. Then
$$\iiint_S \frac{19}{3}\rho^{10/3}dV = \frac{19}{3}\cdot 4\pi\int_0^1 \rho^{10/3}\rho^2\,d\rho = \frac{19}{3}\cdot 4\pi\cdot\frac{3}{19} = 4\pi.$$

(c) $\operatorname{div}\mathbf{F} = 2(x + y + z)$. Over the sphere centered at $(2, 0, 0)$, the means of $x$, $y$, $z$ are $2$, $0$, $0$, so the flux is $2\cdot 2\cdot\frac{4\pi}{3} = \frac{16\pi}{3}$.

(d) $\operatorname{div}\mathbf{F} = 2x$, so $\iiint 2x\,dV = 2\cdot\frac{1}{2}\cdot 1 = 1$.

(e) $\operatorname{div}\mathbf{F} = 3$, and the tetrahedron has volume $\frac{1}{6}(4\cdot 3\cdot 6) = 12$, so the flux is $36$.

(f) $\operatorname{div}\mathbf{F} = 3\rho^2$, so $\iiint 3\rho^2\,dV = 3\cdot 4\pi\int_0^1\rho^4 d\rho = \frac{12\pi}{5}$.

(g) $\operatorname{div}\mathbf{F} = 2\ln r^2 + 2 = 4\ln r + 2$. Then
$$\iiint_S (4\ln r + 2)\,dV = 2\cdot 2\pi\int_0^2 (4\ln r + 2)r\,dr = 4\pi\left(8\ln 2\right) = 32\pi\ln 2,$$
since $\int_0^2 4 r\ln r\,dr = 8\ln 2 - 4$ and $\int_0^2 2r\,dr = 4$.
