---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q163"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 163
question_label: "25"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 234)"
rubric_files: []
has_diagram: false
---

## Problem

The accompanying figure shows a mass-spring system in which a block of mass $m$ is set into vibratory motion by pulling the block beyond its natural position at $x = 0$ and releasing it at time $t = 0$. If friction and air resistance are ignored, then the $x$-coordinate $x(t)$ of the block at time $t$ is given by a function of the form
$$x(t) = c_1\cos\omega t + c_2\sin\omega t$$
where $\omega$ is a fixed constant that depends on the mass of the block and the stiffness of the spring and $c_1$ and $c_2$ are arbitrary. Show that this set of functions forms a subspace of $C^\infty(-\infty, \infty)$.

## Hint

The set is the span of the two functions $\cos\omega t$ and $\sin\omega t$.

## Solution

The set is
$$W = \operatorname{span}\{\cos\omega t, \sin\omega t\} = \{c_1\cos\omega t + c_2\sin\omega t : c_1, c_2 \in \mathbb{R}\}.$$
Sums and scalar multiples of such functions have the same form, and the zero function is obtained with $c_1 = c_2 = 0$. Since $\cos\omega t$ and $\sin\omega t$ are infinitely differentiable, $W \subseteq C^\infty(-\infty, \infty)$, and by the Subspace Test $W$ is a subspace of $C^\infty(-\infty, \infty)$.
