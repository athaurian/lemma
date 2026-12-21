---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 20
question_label: "4.4 Exercise 23"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 251 / book p. 237)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. In Example 1 we showed that the mutually orthogonal vectors $\mathbf{i}$, $\mathbf{j}$, and $\mathbf{k}$ form a linearly independent set of vectors in $\mathbb{R}^3$. Do you think that every set of three nonzero mutually orthogonal vectors in $\mathbb{R}^3$ is linearly independent? Justify your conclusion with a geometric argument.

b. Justify your conclusion with an algebraic argument. [Hint: Use dot products.]

## Hint

Suppose a combination of the vectors is zero and take the dot product of that equation with each vector in turn.

## Solution

**Yes.** Every set of three nonzero mutually orthogonal vectors in $\mathbb{R}^3$ is linearly independent.

**a. Geometric argument.** If three nonzero mutually orthogonal vectors were linearly dependent, one of them would be a linear combination of the other two and hence would lie in the plane that they span. But it is orthogonal to both of those vectors, so it would be orthogonal to every vector in that plane, including itself. That forces the vector to be zero, contradicting the hypothesis.

**b. Algebraic argument.** Suppose $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3 = \mathbf{0}$. Taking the dot product of both sides with $\mathbf{v}_k$ and using $\mathbf{v}_i \cdot \mathbf{v}_k = 0$ for $i \neq k$ gives
$$c_k(\mathbf{v}_k \cdot \mathbf{v}_k) = 0.$$
Since $\mathbf{v}_k \neq \mathbf{0}$, we have $\mathbf{v}_k \cdot \mathbf{v}_k > 0$, so $c_k = 0$ for $k = 1, 2, 3$. The vectors are linearly independent.
