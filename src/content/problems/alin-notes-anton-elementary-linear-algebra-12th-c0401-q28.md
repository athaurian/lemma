---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.6 (Function Approximation; Fourier Series)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 28
question_label: "6.6 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice:
  - "false"
  - "true"
  - "true"
  - "false"
  - "true"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 411 / book p. 397)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(e) determine whether the statement is true or false, and justify your answer.

a. If a function $f$ in $C[a, b]$ is approximated by the function $g$, then the mean square error is the same as the area between the graphs of $f(x)$ and $g(x)$ over the interval $[a, b]$.

b. Given a finite-dimensional subspace $W$ of $C[a, b]$, the function $g = \operatorname{proj}_W f$ minimizes the mean square error.

c. $\{1, \cos x, \sin x, \cos 2x, \sin 2x\}$ is an orthogonal subset of the vector space $C[0, 2\pi]$ with respect to the inner product $\langle f, g\rangle = \int_0^{2\pi} f(x)g(x)\, dx$.

d. $\{1, \cos x, \sin x, \cos 2x, \sin 2x\}$ is an orthonormal subset of the vector space $C[0, 2\pi]$ with respect to the inner product $\langle f, g\rangle = \int_0^{2\pi} f(x)g(x)\, dx$.

e. $\{1, \cos x, \sin x, \cos 2x, \sin 2x\}$ is a linearly independent subset of $C[0, 2\pi]$.

## Hint

Recall that the mean square error is $\int_a^b (f - g)^2\, dx$ and that the orthogonal projection onto a finite-dimensional subspace minimizes it. For parts (c)–(e), compute the pairwise inner products and the norms of $1$, $\cos kx$, $\sin kx$ on $[0, 2\pi]$.

## Solution

**a. False.** The mean square error is $\int_a^b (f(x) - g(x))^2\, dx$, not the area $\int_a^b |f(x) - g(x)|\, dx$. On $[0, 1]$ with $f(x) = 2x$ and $g(x) = 0$, the mean square error is $\int_0^1 4x^2\, dx = \frac{4}{3}$, while the area is $\int_0^1 2x\, dx = 1$.

**b. True.** This is Theorem 6.6.1: among all $g$ in the finite-dimensional subspace $W$ of $C[a, b]$, the orthogonal projection $g = \operatorname{proj}_W f$ minimizes $\int_a^b (f(x) - g(x))^2\, dx$.

**c. True.** The functions are pairwise orthogonal for $\langle f, g\rangle = \int_0^{2\pi} f(x)g(x)\, dx$: for $k, m \in \{1, 2\}$,
$$\int_0^{2\pi} 1\cdot\cos kx\, dx = 0, \qquad \int_0^{2\pi} 1\cdot\sin kx\, dx = 0, \qquad \int_0^{2\pi}\cos kx\sin mx\, dx = 0,$$
and, for $k \neq m$, $\int_0^{2\pi}\cos kx\cos mx\, dx = 0$ and $\int_0^{2\pi}\sin kx\sin mx\, dx = 0$.

**d. False.** The set is orthogonal but not orthonormal, since the vectors do not have norm $1$:
$$\|1\| = \sqrt{2\pi} \neq 1, \qquad \|\cos x\| = \|\sin x\| = \sqrt{\pi} \neq 1.$$

**e. True.** A set of nonzero pairwise orthogonal vectors is linearly independent. If $c_0\cdot 1 + c_1\cos x + d_1\sin x + c_2\cos 2x + d_2\sin 2x = 0$, taking the inner product with each vector in turn gives $c_0\|1\|^2 = 0$, $c_1\|\cos x\|^2 = 0$, and similarly for the remaining coefficients, so every coefficient is zero.
