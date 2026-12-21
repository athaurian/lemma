---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q114"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es31"
question_number: 34
question_label: "TF"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: ["False", "False", "False", "True", "True", "False", "False", "True", "False", "True", "False"]
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 172 / book p. 158)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(k) determine whether the statement is true or false, and justify your answer.

(a) Two equivalent vectors must have the same initial point.

(b) The vectors $(a, b)$ and $(a, b, 0)$ are equivalent.

(c) If $k$ is a scalar and $\mathbf{v}$ is a vector, then $\mathbf{v}$ and $k\mathbf{v}$ are parallel if and only if $k \geq 0$.

(d) The vectors $\mathbf{v} + (\mathbf{u} + \mathbf{w})$ and $(\mathbf{w} + \mathbf{v}) + \mathbf{u}$ are the same.

(e) If $\mathbf{u} + \mathbf{v} = \mathbf{u} + \mathbf{w}$, then $\mathbf{v} = \mathbf{w}$.

(f) If $a$ and $b$ are scalars such that $a\mathbf{u} + b\mathbf{v} = \mathbf{0}$, then $\mathbf{u}$ and $\mathbf{v}$ are parallel vectors.

(g) Collinear vectors with the same length are equal.

(h) If $(a, b, c) + (x, y, z) = (x, y, z)$, then $(a, b, c)$ must be the zero vector.

(i) If $k$ and $m$ are scalars and $\mathbf{u}$ and $\mathbf{v}$ are vectors, then

$$(k + m)(\mathbf{u} + \mathbf{v}) = k\mathbf{u} + m\mathbf{v}.$$

(j) If the vectors $\mathbf{v}$ and $\mathbf{w}$ are given, then the vector equation

$$3(2\mathbf{v} - \mathbf{x}) = 5\mathbf{x} - 4\mathbf{w} + \mathbf{v}$$

can be solved for $\mathbf{x}$.

(k) The linear combinations $a_1\mathbf{v}_1 + a_2\mathbf{v}_2$ and $b_1\mathbf{v}_1 + b_2\mathbf{v}_2$ can only be equal if $a_1 = b_1$ and $a_2 = b_2$.

## Hint

For each "for all" claim, look for the smallest counterexample. For an "if and only if", check both directions.

## Solution

(a) False. Equivalent vectors have the same length and direction, but they may be translated, so their initial points can differ.

(b) False. $(a, b)$ has two components and lives in $R^2$, while $(a, b, 0)$ has three and lives in $R^3$. They are not equal vectors.

(c) False. For $k < 0$, $k\mathbf{v}$ points in the opposite direction but is still parallel to $\mathbf{v}$. For $k = 0$, $k\mathbf{v} = \mathbf{0}$, which the text regards as parallel to every vector.

(d) True. By commutativity and associativity, $\mathbf{v} + (\mathbf{u} + \mathbf{w}) = (\mathbf{v} + \mathbf{u}) + \mathbf{w} = (\mathbf{w} + \mathbf{v}) + \mathbf{u}$.

(e) True. Add $-\mathbf{u}$ to both sides.

(f) False. If $a = b = 0$, then $a\mathbf{u} + b\mathbf{v} = \mathbf{0}$ for any $\mathbf{u}$ and $\mathbf{v}$, including nonparallel ones. For example $\mathbf{u} = (1, 0)$ and $\mathbf{v} = (0, 1)$.

(g) False. Collinear vectors of equal length can point in opposite directions, as $\mathbf{v}$ and $-\mathbf{v}$ do.

(h) True. Subtracting $(x, y, z)$ from both sides gives $(a, b, c) = (0, 0, 0)$.

(i) False. The right side expands as $k\mathbf{u} + k\mathbf{v} + m\mathbf{u} + m\mathbf{v}$, not $k\mathbf{u} + m\mathbf{v}$. For $k = m = 1$, $\mathbf{u} = (1, 0)$, $\mathbf{v} = (0, 1)$, the left side is $(2, 2)$ but the right side is $(1, 1)$.

(j) True. Expanding gives $6\mathbf{v} - 3\mathbf{x} = 5\mathbf{x} - 4\mathbf{w} + \mathbf{v}$, so $8\mathbf{x} = 5\mathbf{v} + 4\mathbf{w}$ and $\mathbf{x} = \frac{1}{8}(5\mathbf{v} + 4\mathbf{w})$.

(k) False. If $\mathbf{v}_1$ and $\mathbf{v}_2$ are linearly dependent the coefficients need not match. For $\mathbf{v}_1 = \mathbf{v}_2 = (1, 0)$, $2\mathbf{v}_1 + 1\mathbf{v}_2 = 3\mathbf{v}_1 + 0\mathbf{v}_2 = (3, 0)$.
