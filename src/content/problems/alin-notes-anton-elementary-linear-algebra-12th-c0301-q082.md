---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q082"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 82
question_label: "5.1 Exercise 17"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 313 / book p. 299)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Let $D^{2}: C^{\infty}(-\infty, \infty) \to C^{\infty}(-\infty, \infty)$ be the operator that maps a function into its second derivative.

a. Show that $D^{2}$ is linear.

b. Show that if $\omega$ is a positive constant, then $\sin\sqrt{\omega}x$ and $\cos\sqrt{\omega}x$ are eigenvectors of $D^{2}$, and find their corresponding eigenvalues.

## Hint

Linearity of $D^{2}$ follows from the linearity of differentiation. For (b), differentiate each function twice.

## Solution

**a.** Let $f, g \in C^{\infty}(-\infty, \infty)$ and let $c_{1}, c_{2}$ be scalars. The second derivative of a linear combination is

$$D^{2}(c_{1}f + c_{2}g) = (c_{1}f + c_{2}g)'' = c_{1}f'' + c_{2}g'' = c_{1}D^{2}(f) + c_{2}D^{2}(g),$$

so $D^{2}$ is linear.

**b.** Let $\omega > 0$. Differentiating twice,

$$D^{2}\left(\sin\sqrt{\omega}x\right) = \left(\sqrt{\omega}\cos\sqrt{\omega}x\right)' = -\omega\sin\sqrt{\omega}x,$$

$$D^{2}\left(\cos\sqrt{\omega}x\right) = \left(-\sqrt{\omega}\sin\sqrt{\omega}x\right)' = -\omega\cos\sqrt{\omega}x.$$

Both functions are nonzero, so they are eigenvectors of $D^{2}$, and both correspond to the eigenvalue $\lambda = -\omega$.
