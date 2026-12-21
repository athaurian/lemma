---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 40
question_label: "6"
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

A line $L$ through the origin in $\mathbb{R}^3$ can be represented by parametric equations of the form $x = at$, $y = bt$, and $z = ct$. Use these equations to show that $L$ is a subspace of $\mathbb{R}^3$ by showing that if $\mathbf{v}_1 = (x_1, y_1, z_1)$ and $\mathbf{v}_2 = (x_2, y_2, z_2)$ are points on $L$ and $k$ is any real number, then $k\mathbf{v}_1$ and $\mathbf{v}_1 + \mathbf{v}_2$ are also points on $L$.

## Hint

Write $\mathbf{v}_1 = (at_1, bt_1, ct_1)$ and $\mathbf{v}_2 = (at_2, bt_2, ct_2)$, then use the parameters $kt_1$ and $t_1 + t_2$.

## Solution

Points on $L$ have the form $(at, bt, ct)$ for some real $t$.

For $\mathbf{v}_1 = (at_1, bt_1, ct_1)$ and a scalar $k$,
$$k\mathbf{v}_1 = (kat_1, kbt_1, kct_1) = \big(a(kt_1), b(kt_1), c(kt_1)\big),$$
which is the point of $L$ with parameter $kt_1$.

For $\mathbf{v}_2 = (at_2, bt_2, ct_2)$,
$$\mathbf{v}_1 + \mathbf{v}_2 = \big(a(t_1 + t_2), b(t_1 + t_2), c(t_1 + t_2)\big),$$
which is the point of $L$ with parameter $t_1 + t_2$.

Hence $L$ is closed under addition and scalar multiplication. It also contains the origin $(t = 0)$, so $L$ is a subspace of $\mathbb{R}^3$.
