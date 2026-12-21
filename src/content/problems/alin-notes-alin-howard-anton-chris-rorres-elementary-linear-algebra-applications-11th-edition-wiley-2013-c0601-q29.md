---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q29"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.10 (Equilibrium Temperature Distributions)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex1010"
question_number: 6
question_label: "T2"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q29.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 627 / book p. 613)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise T1"
    id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q28"
has_diagram: false
---

## Problem

The results of the preceding exercise and the discussion in the text suggest the following algorithm for solving for the equilibrium temperature in the square region
$$R = \{(x, y) \mid 0 \le x \le 1,\ 0 \le y \le 1\}$$
given the boundary conditions $u(x, 0) = T_B$, $u(x, 1) = T_T$, $u(0, y) = T_L$, $u(1, y) = T_R$.

1. Choose a value for $n$, and then choose an initial guess, say
$$U^{(0)}_{n+1} = \begin{bmatrix} 0 & T_L & \cdots & T_L & 0 \\ T_B & 0 & \cdots & 0 & T_T \\ \vdots & \vdots & & \vdots & \vdots \\ T_B & 0 & \cdots & 0 & T_T \\ 0 & T_R & \cdots & T_R & 0 \end{bmatrix}.$$

2. For each value of $k = 0, 1, 2, 3, \ldots$, compute $U^{(k+1)}_{n+1}$ using
$$U^{(k+1)}_{n+1} = \frac{1}{4}\left(M_{n+1}U^{(k)}_{n+1} + U^{(k)}_{n+1}M_{n+1}\right)$$
where $M_{n+1}$ is as defined in Exercise T1. Then adjust $U^{(k+1)}_{n+1}$ by replacing all edge entries by the initial edge entries in $U^{(0)}_{n+1}$. [Note: The edge entries of a matrix are the entries in the first and last columns and first and last rows.]

3. Continue this process until $U^{(k+1)}_{n+1} - U^{(k)}_{n+1}$ is approximately the zero matrix. This suggests that
$$U_{n+1} = \lim_{k \to \infty} U^{(k)}_{n+1}.$$

Use a computer and this algorithm to solve for $u(x, y)$ given that
$$u(x, 0) = 0, \quad u(x, 1) = 0, \quad u(0, y) = 0, \quad u(1, y) = 2.$$
Choose $n = 6$ and compute up to $U^{(30)}_{n+1}$. The exact solution can be expressed as
$$u(x, y) = \sum_{m=1}^{\infty} \frac{8\sinh[(2m-1)\pi x]\sin[(2m-1)\pi y]}{\pi(2m-1)\sinh[(2m-1)\pi]}.$$
Use a computer to compute $u(i/6, j/6)$ for $i, j = 0, 1, 2, 3, 4, 5, 6$, and then compare your results to the values of $u(i/6, j/6)$ in $U^{(30)}_{n+1}$.

## Hint

The iteration is the discrete mean-value property applied simultaneously to every interior mesh point, so it converges to the solution of the linear system $(I - M)U = \text{boundary terms}$. Run it with exact fractions and compare with a truncated Fourier series.

## Solution

For $n = 6$ the mesh is $7 \times 7$, with $u = 0$ on the left, top, and bottom edges and $u = 2$ on the right edge. Iterating $U^{(k+1)} = \frac14(M U^{(k)} + U^{(k)}M)$ and resetting the boundary entries to their prescribed values gives, after 30 iterations (rounded to four decimals),

$$U^{(30)}_7 = \begin{bmatrix} 0 & 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & .0600 & .1025 & .1175 & .1025 & .0600 & 0 \\ 0 & .1391 & .2346 & .2680 & .2346 & .1391 & 0 \\ 0 & .2640 & .4334 & .4896 & .4334 & .2640 & 0 \\ 0 & .4866 & .7498 & .8296 & .7498 & .4866 & 0 \\ 0 & .9348 & 1.2540 & 1.3336 & 1.2540 & .9348 & 0 \\ 0 & 2 & 2 & 2 & 2 & 2 & 0 \end{bmatrix},$$

with rows indexed by $i$ (the $x$-direction) and columns by $j$ (the $y$-direction).

The exact solution, evaluated at the same points with a truncated series, gives for example $u(1/6, 1/6) \approx .0607$, $u(3/6, 3/6) = .5$, and $u(5/6, 3/6) \approx 1.3566$. Comparing all interior entries of $U^{(30)}$ with the exact values, the largest difference is about $.023$, at $(i, j) = (5, 2)$ where $U^{(30)} \approx 1.2540$ and the exact value is $\approx 1.2773$. The agreement is what the discretization error of an $h = 1/6$ mesh predicts: $U^{(30)}$ solves the discrete mean-value equations, and the discrete solution converges to the exact $u(x,y)$ as $n$ increases. (Near the hot edge the Fourier series converges slowly, so the exact values at points with $i = 6$ are best taken as the boundary value $2$.)
