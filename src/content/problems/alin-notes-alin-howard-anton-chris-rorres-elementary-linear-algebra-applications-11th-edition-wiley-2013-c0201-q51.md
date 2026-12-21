---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q51"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 51
question_label: "17"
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

(Calculus required) Show that the set of continuous functions $\mathbf{f} = f(x)$ on $[a, b]$ such that
$$\int_a^b f(x)\,dx = 0$$
is a subspace of $C[a, b]$.

## Hint

Use the linearity of the definite integral.

## Solution

Let $W$ be the set of continuous functions on $[a, b]$ with $\int_a^b f(x)\,dx = 0$. The zero function lies in $W$. If $f, g \in W$ and $k$ is a scalar, then
$$\int_a^b \big(f(x) + g(x)\big)\,dx = \int_a^b f(x)\,dx + \int_a^b g(x)\,dx = 0 + 0 = 0$$
and
$$\int_a^b kf(x)\,dx = k\int_a^b f(x)\,dx = 0.$$
Thus $W$ is closed under addition and scalar multiplication, so $W$ is a subspace of $C[a, b]$.
