---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q112"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es33"
question_number: 41
question_label: "TF"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: ["True","True","True","True","True","False","False"]
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 177 / book p. 163)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(g) determine whether the statement is true or false, and justify your answer.

(a) The vectors $(3, -1, 2)$ and $(0, 0, 0)$ are orthogonal.

(b) If $\mathbf{u}$ and $\mathbf{v}$ are orthogonal vectors, then for all nonzero scalars $k$ and $m$, $k\mathbf{u}$ and $m\mathbf{v}$ are orthogonal vectors.

(c) The orthogonal projection of $\mathbf{u}$ on $\mathbf{a}$ is perpendicular to the vector component of $\mathbf{u}$ orthogonal to $\mathbf{a}$.

(d) If $\mathbf{a}$ and $\mathbf{b}$ are orthogonal vectors, then for every nonzero vector $\mathbf{u}$, we have $\operatorname{proj}_{\mathbf{a}}(\operatorname{proj}_{\mathbf{b}}(\mathbf{u})) = \mathbf{0}$.

(e) If $\mathbf{a}$ and $\mathbf{u}$ are nonzero vectors, then $\operatorname{proj}_{\mathbf{a}}(\operatorname{proj}_{\mathbf{a}}(\mathbf{u})) = \operatorname{proj}_{\mathbf{a}}(\mathbf{u})$.

(f) If the relationship $\operatorname{proj}_{\mathbf{a}}\mathbf{u} = \operatorname{proj}_{\mathbf{a}}\mathbf{v}$ holds for some nonzero vector $\mathbf{a}$, then $\mathbf{u} = \mathbf{v}$.

(g) For all vectors $\mathbf{u}$ and $\mathbf{v}$, it is true that $\lVert\mathbf{u} + \mathbf{v}\rVert = \lVert\mathbf{u}\rVert + \lVert\mathbf{v}\rVert$.

## Hint

For a "for all" statement look for a counterexample; for a construction statement check the defining property.

## Solution

(a) True. $(3, -1, 2)\cdot(0, 0, 0) = 0$, and the zero vector is orthogonal to every vector.

(b) True. $(k\mathbf{u})\cdot(m\mathbf{v}) = km(\mathbf{u}\cdot\mathbf{v}) = 0$.

(c) True. By definition $\mathbf{u} = \operatorname{proj}_{\mathbf{a}}\mathbf{u} + (\mathbf{u} - \operatorname{proj}_{\mathbf{a}}\mathbf{u})$, and the two summands are orthogonal (Theorem 3.3.2).

(d) True. $\operatorname{proj}_{\mathbf{b}}(\mathbf{u})$ is a scalar multiple of $\mathbf{b}$, and $\mathbf{a}$ is orthogonal to $\mathbf{b}$, so its projection on $\mathbf{a}$ is $\mathbf{0}$.

(e) True. $\operatorname{proj}_{\mathbf{a}}(\mathbf{u})$ already lies along $\mathbf{a}$, so projecting it on $\mathbf{a}$ leaves it unchanged.

(f) False. Only the components along $\mathbf{a}$ agree. For example $\mathbf{a} = (1, 0)$, $\mathbf{u} = (1, 1)$, $\mathbf{v} = (1, -1)$ give $\operatorname{proj}_{\mathbf{a}}\mathbf{u} = \operatorname{proj}_{\mathbf{a}}\mathbf{v} = (1, 0)$, yet $\mathbf{u} \ne \mathbf{v}$.

(g) False. This is equality in the triangle inequality, which fails when the vectors are not in the same direction: $\mathbf{u} = (1, 0)$, $\mathbf{v} = (0, 1)$ give $\lVert\mathbf{u} + \mathbf{v}\rVert = \sqrt{2}$ but $\lVert\mathbf{u}\rVert + \lVert\mathbf{v}\rVert = 2$.
