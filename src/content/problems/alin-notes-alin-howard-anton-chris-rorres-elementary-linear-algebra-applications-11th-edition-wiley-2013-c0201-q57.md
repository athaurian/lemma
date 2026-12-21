---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q57"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 57
question_label: "23"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 201)"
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

The set of functions is
$$W = \operatorname{span}\{\cos\omega t, \sin\omega t\} = \{c_1\cos\omega t + c_2\sin\omega t : c_1, c_2 \in \mathbb{R}\}.$$
By Theorem 4.2.3(a), the span of a set of vectors in a vector space is a subspace. Since $\cos\omega t$ and $\sin\omega t$ are infinitely differentiable, $W \subseteq C^\infty(-\infty, \infty)$, so $W$ is a subspace of $C^\infty(-\infty, \infty)$.

Concretely, sums and scalar multiples of such functions have the same form, and the zero function is obtained with $c_1 = c_2 = 0$.
