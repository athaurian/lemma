---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q113"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps146"
question_number: 20
question_label: "14.6 Exercise 20"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q113.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 778)"
rubric_files: []
has_diagram: false
---

## Problem

Calculate $\displaystyle\iint_{\partial S}\mathbf{F}\cdot\mathbf{n}\,dS$. In each case, $\mathbf{r} = x\mathbf{i} + y\mathbf{j} + z\mathbf{k}$.
(a) $\mathbf{F} = \mathbf{r}/\|\mathbf{r}\|^3$; $S$ is the solid sphere $(x - 2)^2 + y^2 + z^2 \le 1$.
(b) $\mathbf{F} = \mathbf{r}/\|\mathbf{r}\|^3$; $S$ is the solid sphere $x^2 + y^2 + z^2 \le a^2$.
(c) $\mathbf{F} = \mathbf{r}/\|\mathbf{r}\|^2$; $S$ as in part (b).
(d) $\mathbf{F} = f(\|\mathbf{r}\|)\mathbf{r}$, $f$ any scalar function; $S$ as in part (b).
(e) $\mathbf{F} = \|\mathbf{r}\|^n\mathbf{r}$, $n \ge 0$; $S$ is the solid sphere $x^2 + y^2 + z^2 \le az$ ($\rho \le a\cos\phi$ in spherical coordinates).

## Hint

Use $\nabla\cdot(f(\rho)\mathbf{r}) = 3f + \rho f'$ and integrate radially. The shifted sphere in (a) misses the origin.

## Solution

(a) The field $\mathbf{r}/\rho^3$ has divergence $0$ away from the origin, and the sphere centered at $(2, 0, 0)$ does not contain the origin, so the flux is $\boxed{0}$.

(b) The sphere contains the origin. Since $\operatorname{div}\mathbf{F} = 0$ away from it, shrink the surface to a small sphere of radius $\epsilon$: the flux is $\epsilon^{-3}\cdot 4\pi\epsilon^2\cdot\epsilon = 4\pi$. Hence $\boxed{4\pi}$.

(c) $\operatorname{div}(\mathbf{r}/\rho^2) = 3/\rho^2 - 2/\rho^2 = 1/\rho^2$. Hence
$$\iiint_S \frac{1}{\rho^2}dV = 4\pi a.$$

(d) $\operatorname{div}(f\mathbf{r}) = 3f + \rho f'$, so
$$\iiint_S (3f + \rho f')\,dV = 4\pi\int_0^a (3f + \rho f')\rho^2\,d\rho = 4\pi\int_0^a \frac{d}{d\rho}(\rho^3 f)\,d\rho = 4\pi a^3 f(a).$$

(e) $\operatorname{div}(\rho^n\mathbf{r}) = (n + 3)\rho^n$. With $\rho \le a\cos\phi$,
$$\iiint_S (n+3)\rho^{n+2}\sin\phi\,d\rho\,d\phi\,d\theta = (n+3)2\pi a^{n+3}\int_0^{\pi/2}\cos^{n+3}\phi\sin\phi\,d\phi = \frac{2\pi a^{n+3}}{n+4}.
