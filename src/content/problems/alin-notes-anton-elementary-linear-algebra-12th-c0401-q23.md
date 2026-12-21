---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.6 (Function Approximation; Fourier Series)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 23
question_label: "6.6 Exercise 6"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q23.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 411 / book p. 397)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the Gram–Schmidt process to obtain the orthonormal basis (5) from the basis (3).

## Hint

The basis (3) is $1, \cos x, \ldots, \cos nx, \sin x, \ldots, \sin nx$ and the inner product is $\langle f, g\rangle = \int_0^{2\pi} f(x)g(x)\, dx$. These functions are already pairwise orthogonal, so each Gram–Schmidt step reduces to dividing by the norm.

## Solution

The basis (3) is
$$1, \cos x, \cos 2x, \ldots, \cos nx, \sin x, \sin 2x, \ldots, \sin nx,$$
and the inner product is $\langle f, g\rangle = \int_0^{2\pi} f(x)g(x)\, dx$. For $k, m \ge 1$,
$$\int_0^{2\pi} 1\cdot\cos kx\, dx = 0, \qquad \int_0^{2\pi} 1\cdot\sin kx\, dx = 0, \qquad \int_0^{2\pi}\cos kx\sin mx\, dx = 0,$$
and, for $k \neq m$,
$$\int_0^{2\pi}\cos kx\cos mx\, dx = 0, \qquad \int_0^{2\pi}\sin kx\sin mx\, dx = 0.$$
The nonzero norms are
$$\|1\|^2 = \int_0^{2\pi} 1\, dx = 2\pi, \qquad \|\cos kx\|^2 = \int_0^{2\pi}\cos^2 kx\, dx = \pi, \qquad \|\sin kx\|^2 = \int_0^{2\pi}\sin^2 kx\, dx = \pi.$$
In the Gram–Schmidt process, the new vector is $u_i = v_i - \sum_{j<i}\langle v_i, g_j\rangle g_j$ followed by $g_i = u_i/\|u_i\|$. Since every cross inner product is zero, $u_i = v_i$, so each step is just a normalization:
$$g_0 = \frac{1}{\sqrt{2\pi}}, \qquad g_k = \frac{\cos kx}{\sqrt{\pi}}\ (k = 1, \ldots, n), \qquad g_{n+k} = \frac{\sin kx}{\sqrt{\pi}}\ (k = 1, \ldots, n),$$
which is the orthonormal basis (5).
