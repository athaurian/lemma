---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q198"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 46
question_label: "TF"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: ["True", "True", "True", "True", "True", "False", "False"]
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 197 / book p. 183)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(g) determine whether the statement is true or false, and justify your answer.

(a) The vectors $(3, -1, 2)$ and $(0, 0, 0)$ are orthogonal.

(b) If $\mathbf{u}$ and $\mathbf{v}$ are orthogonal vectors, then for all nonzero scalars $k$ and $m$, $k\mathbf{u}$ and $m\mathbf{v}$ are orthogonal vectors.

(c) The orthogonal projection of $\mathbf{u}$ on $\mathbf{a}$ is perpendicular to the vector component of $\mathbf{u}$ orthogonal to $\mathbf{a}$.

(d) If $\mathbf{a}$ and $\mathbf{b}$ are orthogonal vectors, then for every nonzero vector $\mathbf{u}$, we have

$$\operatorname{proj}_{\mathbf{a}}(\operatorname{proj}_{\mathbf{b}}(\mathbf{u})) = \mathbf{0}.$$

(e) If $\mathbf{a}$ and $\mathbf{u}$ are nonzero vectors, then

$$\operatorname{proj}_{\mathbf{a}}(\operatorname{proj}_{\mathbf{a}}(\mathbf{u})) = \operatorname{proj}_{\mathbf{a}}(\mathbf{u}).$$

(f) If the relationship

$$\operatorname{proj}_{\mathbf{a}}\mathbf{u} = \operatorname{proj}_{\mathbf{a}}\mathbf{v}$$

holds for some nonzero vector $\mathbf{a}$, then $\mathbf{u} = \mathbf{v}$.

(g) For all vectors $\mathbf{u}$ and $\mathbf{v}$, it is true that

$$\|\mathbf{u} + \mathbf{v}\| = \|\mathbf{u}\| + \|\mathbf{v}\|.$$

## Hint

For an identity that claims to hold for all vectors, look for a counterexample. For a projection claim, write the projection formula.

## Solution

(a) True. $(3, -1, 2)\cdot(0, 0, 0) = 0$, and the zero vector is orthogonal to every vector.

(b) True. $(k\mathbf{u})\cdot(m\mathbf{v}) = km(\mathbf{u}\cdot\mathbf{v}) = 0$ since $km \neq 0$ and $\mathbf{u}\cdot\mathbf{v} = 0$.

(c) True. $\mathbf{u} = \operatorname{proj}_{\mathbf{a}}\mathbf{u} + (\mathbf{u} - \operatorname{proj}_{\mathbf{a}}\mathbf{u})$ and the two summands are orthogonal by the Projection Theorem.

(d) True. $\operatorname{proj}_{\mathbf{b}}(\mathbf{u})$ is a scalar multiple of $\mathbf{b}$, and $\mathbf{a}$ is orthogonal to $\mathbf{b}$, so projecting it on $\mathbf{a}$ gives $\mathbf{0}$.

(e) True. $\operatorname{proj}_{\mathbf{a}}(\mathbf{u})$ already lies along $\mathbf{a}$, so its projection on $\mathbf{a}$ is itself.

(f) False. Only the components along $\mathbf{a}$ agree. For $\mathbf{a} = (1, 0)$, $\mathbf{u} = (1, 1)$, and $\mathbf{v} = (1, -1)$, both projections equal $(1, 0)$ but $\mathbf{u} \neq \mathbf{v}$.

(g) False. This is the equality case of the triangle inequality, which fails unless the vectors point in the same direction. For $\mathbf{u} = (1, 0)$ and $\mathbf{v} = (0, 1)$, $\|\mathbf{u} + \mathbf{v}\| = \sqrt{2}$ but $\|\mathbf{u}\| + \|\mathbf{v}\| = 2$.
