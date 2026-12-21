---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q154"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 154
question_label: "5.3 Exercise 3"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q154.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 336 / book p. 322)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–4, show that $\mathbf{u}$, $\mathbf{v}$, and $k$ satisfy Theorem 5.3.1.

3. $\mathbf{u} = (3 - 4i,\ 2 + i,\ -6i)$, $\mathbf{v} = (1 + i,\ 2 - i,\ 4)$, $k = i$

## Hint

Theorem 5.3.1 states that conjugation is an involution, that it factors out of scalar multiples as $\overline{k\mathbf{u}} = \bar{k}\,\overline{\mathbf{u}}$ (the scalar is conjugated too), and that it respects sums and differences. Compute both sides of each identity.

## Solution

Here

$$\overline{\mathbf{u}} = (3 + 4i,\ 2 - i,\ 6i), \qquad \overline{\mathbf{v}} = (1 - i,\ 2 + i,\ 4), \qquad \bar{k} = -i.$$

(a) Conjugating $\overline{\mathbf{u}}$ again returns every entry, so $\overline{\overline{\mathbf{u}}} = (3 - 4i,\ 2 + i,\ -6i) = \mathbf{u}$.

(b) $k\mathbf{u} = i(3 - 4i,\ 2 + i,\ -6i) = (4 + 3i,\ -1 + 2i,\ 6)$, hence $\overline{k\mathbf{u}} = (4 - 3i,\ -1 - 2i,\ 6)$. On the other side, $\bar{k}\,\overline{\mathbf{u}} = -i(3 + 4i,\ 2 - i,\ 6i) = (4 - 3i,\ -1 - 2i,\ 6)$.

(c) $\mathbf{u} + \mathbf{v} = (4 - 3i,\ 4,\ 4 - 6i)$, so $\overline{\mathbf{u} + \mathbf{v}} = (4 + 3i,\ 4,\ 4 + 6i)$, and $\overline{\mathbf{u}} + \overline{\mathbf{v}} = (4 + 3i,\ 4,\ 4 + 6i)$ is the same vector.

(d) $\mathbf{u} - \mathbf{v} = (2 - 5i,\ 2i,\ -4 - 6i)$, so $\overline{\mathbf{u} - \mathbf{v}} = (2 + 5i,\ -2i,\ -4 + 6i)$, and $\overline{\mathbf{u}} - \overline{\mathbf{v}} = (2 + 5i,\ -2i,\ -4 + 6i)$ is the same vector.

All four identities of Theorem 5.3.1 hold for these vectors and this scalar.
