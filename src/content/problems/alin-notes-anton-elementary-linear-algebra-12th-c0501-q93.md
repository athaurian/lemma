---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q93"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 522)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) Let $p(x)$ and $q(x)$ be continuous functions, and let $V$ be the subspace of $C(-\infty, \infty)$ consisting of all twice differentiable functions. Define $L : V \to V$ by

$$L(y(x)) = y''(x) + p(x)y'(x) + q(x)y(x).$$

(a) Show that $L$ is a linear transformation.

(b) Consider the special case where $p(x) = 0$ and $q(x) = 1$. Show that the function

$$\phi(x) = c_1\sin x + c_2\cos x$$

is in the kernel of $L$ for all real values of $c_1$ and $c_2$.

## Hint

For (a) use the linearity of differentiation. For (b) note that the second derivative of $\sin x$ is $-\sin x$, and the same for $\cos x$.

## Solution

(a) For twice differentiable $y, z$ and scalars $k$:

$$L(y + z) = (y + z)'' + p(y + z)' + q(y + z) = (y'' + py' + qy) + (z'' + pz' + qz) = L(y) + L(z),$$

$$L(ky) = (ky)'' + p(ky)' + q(ky) = k(y'' + py' + qy) = kL(y).$$

So $L$ is linear.

(b) With $p = 0$ and $q = 1$, $L(\phi) = \phi'' + \phi$. Since $(\sin x)'' = -\sin x$ and $(\cos x)'' = -\cos x$,

$$L(\phi) = -\phi + \phi = 0,$$

so $\phi$ lies in the kernel of $L$ for every choice of $c_1, c_2$.
