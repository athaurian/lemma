---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q139"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 38
question_label: "TF"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice:
  - "true"
  - "false"
  - "true"
  - "true"
  - "false"
  - "true"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 480 / book p. 466)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(f) determine whether the statement is true or false, and justify your answer.

(a) The composition of two linear transformations is also a linear transformation.

(b) If $T_1 : V \to V$ and $T_2 : V \to V$ are any two linear operators, then $T_1 \circ T_2 = T_2 \circ T_1$.

(c) The inverse of a one-to-one linear transformation is a linear transformation.

(d) If a linear transformation $T$ has an inverse, then the kernel of $T$ is the zero subspace.

(e) If $T : \mathbb{R}^2 \to \mathbb{R}^2$ is the orthogonal projection onto the $x$-axis, then $T^{-1} : \mathbb{R}^2 \to \mathbb{R}^2$ maps each point on the $x$-axis onto a line that is perpendicular to the $x$-axis.

(f) If $T_1 : U \to V$ and $T_2 : V \to W$ are linear transformations, and if $T_1$ is not one-to-one, then neither is $T_2 \circ T_1$.

## Hint

For each statement either prove it from the definitions or produce a counterexample. Recall that $\ker(T_2 \circ T_1)$ contains $\ker(T_1)$, and that a projection onto a line is never one-to-one.

## Solution

(a) True. For $v, w$ and scalars $a, b$,
$$(T_2 \circ T_1)(av + bw) = T_2(aT_1(v) + bT_1(w)) = a(T_2 \circ T_1)(v) + b(T_2 \circ T_1)(w).$$

(b) False. On $\mathbb{R}^2$ let $T_1(x, y) = (x, 0)$ and $T_2(x, y) = (y, x)$. Then $(T_1 \circ T_2)(x, y) = (y, 0)$ while $(T_2 \circ T_1)(x, y) = (0, x)$, which differ for $(x, y) = (1, 0)$.

(c) True. If $T$ is one-to-one, its inverse on $R(T)$ satisfies $T^{-1}(aw_1 + bw_2) = aT^{-1}(w_1) + bT^{-1}(w_2)$ because $T$ is linear (see the proof that $T^{-1} : R(T) \to V$ is linear).

(d) True. If $T^{-1}$ exists then $T$ is one-to-one, which is equivalent to $\ker(T) = \{0\}$.

(e) False. The orthogonal projection onto the $x$-axis has kernel equal to the $y$-axis and is not one-to-one, so it has no inverse $T^{-1} : \mathbb{R}^2 \to \mathbb{R}^2$. (Interpreting $T^{-1}$ as the inverse image, the preimage of a point $(x, 0)$ is the vertical line through it, but no inverse function exists.)

(f) True. Since $T_1$ is not one-to-one there is a nonzero $u$ with $T_1(u) = 0$. Then $(T_2 \circ T_1)(u) = T_2(0) = 0$, so $u \in \ker(T_2 \circ T_1)$ and $T_2 \circ T_1$ is not one-to-one.
