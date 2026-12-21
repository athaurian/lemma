---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q146"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q146.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 485 / book p. 471)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, state whether the transformation is an isomorphism. No proof required.

7. $c_1\sin x + c_2\cos x \to (c_1, c_2)$ from the subspace of $C(-\infty, \infty)$ spanned by $S = \{\sin x, \cos x\}$ to $\mathbb{R}^2$.

## Hint

The map reads off coordinates relative to $S$. It is an isomorphism exactly when $\sin x$ and $\cos x$ are linearly independent, which the values at $0$ and $\pi/2$ confirm.

## Solution

Yes, it is an isomorphism. The map is linear and it is exactly the coordinate map of the subspace $W = \operatorname{span}\{\sin x, \cos x\}$ relative to the ordered set $S$.

It is one-to-one, since $c_1\sin x + c_2\cos x = 0$ for all $x$ forces $c_1 = c_2 = 0$: evaluate at $x = 0$ to get $c_2 = 0$ and at $x = \pi/2$ to get $c_1 = 0$.

It is onto, since every pair $(c_1, c_2) \in \mathbb{R}^2$ is the image of $c_1\sin x + c_2\cos x \in W$. Equivalently, the coordinate matrix relative to the bases $S$ and the standard basis is $I_2$.
