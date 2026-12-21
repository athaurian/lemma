---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q90"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 19
question_label: "19"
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

(Calculus required)

(a) Show that if $f = f(x)$ is twice differentiable, then the function $D : C^2(-\infty, \infty) \to F(-\infty, \infty)$ defined by the formula $D(f) = f''(x)$ is a linear transformation.

(b) Find a basis for the kernel of $D$.

(c) Show that the set of functions satisfying the equation $D(f) = f(x)$ is a two-dimensional subspace of $C^2(-\infty, \infty)$, and find a basis for this subspace.

## Hint

For (b) solve $f'' = 0$. For (c) solve $f'' = f$, whose characteristic equation is $r^2 = 1$.

## Solution

(a) For twice differentiable $f, g$ and scalars $k$:

$$D(f + g) = (f + g)'' = f'' + g'' = D(f) + D(g), \quad D(kf) = (kf)'' = kf'' = kD(f).$$

Hence $D$ is linear.

(b) $f'' = 0$ means $f$ is a linear function, so the kernel is $\{c_0 + c_1x\}$ with basis $\{1, x\}$.

(c) The solutions of $f'' = f$ are linear combinations of $e^x$ and $e^{-x}$. Indeed, writing the equation as $(D - I)(D + I)f = 0$, each factor kills a one-dimensional space ($e^x$ and $e^{-x}$ respectively), and these spaces intersect only in $\{0\}$. The solution set is closed under addition and scalar multiplication because $D$ is linear, so it is a subspace, and it has dimension 2 with basis

$$\{e^x, e^{-x}\}.$$

Equivalently, one can use the basis $\{\cosh x, \sinh x\}$.
