---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q155"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 155
question_label: "5.3 Exercise 4"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q155.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 336 / book p. 322)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–4, show that $\mathbf{u}$, $\mathbf{v}$, and $k$ satisfy Theorem 5.3.1.

4. $\mathbf{u} = (6,\ 1 + 4i,\ 6 - 2i)$, $\mathbf{v} = (4,\ 3 + 2i,\ i - 3)$, $k = -i$

## Hint

Theorem 5.3.1 states that conjugation is an involution, that it factors out of scalar multiples as $\overline{k\mathbf{u}} = \bar{k}\,\overline{\mathbf{u}}$ (the scalar is conjugated too), and that it respects sums and differences. Compute both sides of each identity.

## Solution

Here

$$\overline{\mathbf{u}} = (6,\ 1 - 4i,\ 6 + 2i), \qquad \overline{\mathbf{v}} = (4,\ 3 - 2i,\ -3 - i), \qquad \bar{k} = i.$$

(a) Conjugating $\overline{\mathbf{u}}$ again returns every entry, so $\overline{\overline{\mathbf{u}}} = (6,\ 1 + 4i,\ 6 - 2i) = \mathbf{u}$.

(b) $k\mathbf{u} = -i(6,\ 1 + 4i,\ 6 - 2i) = (-6i,\ 4 - i,\ -2 - 6i)$, hence $\overline{k\mathbf{u}} = (6i,\ 4 + i,\ -2 + 6i)$. On the other side, $\bar{k}\,\overline{\mathbf{u}} = i(6,\ 1 - 4i,\ 6 + 2i) = (6i,\ 4 + i,\ -2 + 6i)$.

(c) $\mathbf{u} + \mathbf{v} = (10,\ 4 + 6i,\ 3 - i)$, so $\overline{\mathbf{u} + \mathbf{v}} = (10,\ 4 - 6i,\ 3 + i)$, and $\overline{\mathbf{u}} + \overline{\mathbf{v}} = (10,\ 4 - 6i,\ 3 + i)$ is the same vector.

(d) $\mathbf{u} - \mathbf{v} = (2,\ -2 + 2i,\ 9 - 3i)$, so $\overline{\mathbf{u} - \mathbf{v}} = (2,\ -2 - 2i,\ 9 + 3i)$, and $\overline{\mathbf{u}} - \overline{\mathbf{v}} = (2,\ -2 - 2i,\ 9 + 3i)$ is the same vector.

All four identities of Theorem 5.3.1 hold for these vectors and this scalar.
