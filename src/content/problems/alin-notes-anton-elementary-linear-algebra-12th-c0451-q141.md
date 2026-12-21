---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q141"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 141
question_label: "8.2 Exercise 37"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 484 / book p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) The Fundamental Theorem of Calculus implies that integration and differentiation reverse the actions of each other. Define a transformation $D : P_n \to P_{n-1}$ by $D(p(x)) = p'(x)$, and define $J : P_{n-1} \to P_n$ by
$$J(p(x)) = \int_{0}^{x} p(t)\,dt.$$
a. Show that $D$ and $J$ are linear transformations.

b. Explain why $J$ is not the inverse transformation of $D$.

c. Can the domains and/or codomains of $D$ and $J$ be restricted so they are inverse linear transformations?

## Hint

Compute both $D \circ J$ and $J \circ D$.

## Solution

**a.** By the linearity of the derivative, $D(p+q) = (p+q)' = p'+q' = D(p)+D(q)$ and $D(kp) = kp' = kD(p)$. By the linearity of the integral, $J(p+q) = \int_0^x (p+q) = J(p)+J(q)$ and $J(kp) = k\int_0^x p = kJ(p)$.

**b.** $D(J(p)) = \frac{d}{dx}\int_0^x p(t)\,dt = p(x)$ (the Fundamental Theorem), so $D \circ J$ is the identity on $P_{n-1}$. But
$$J(D(p)) = \int_0^x p'(t)\,dt = p(x) - p(0),$$
which differs from $p(x)$ unless $p(0) = 0$. So $J$ is not the inverse of $D$.

**c.** Yes. Restrict $D$ to the subspace $\{p \in P_n : p(0) = 0\}$ with codomain $P_{n-1}$. On that subspace $J(D(p)) = p(x)-p(0) = p(x)$, and $D(J(p)) = p$, so $D$ and $J$ become inverse linear transformations.
