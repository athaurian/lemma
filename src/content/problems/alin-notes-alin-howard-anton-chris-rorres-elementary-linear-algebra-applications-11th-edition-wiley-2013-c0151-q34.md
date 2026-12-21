---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q34"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es31"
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
correct_choice: ["False","False","False","True","True","False","False","True","False","True","False"]
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 156 / book p. 142)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(k) determine whether the statement is true or false, and justify your answer.

(a) Two equivalent vectors must have the same initial point.

(b) The vectors $(a, b)$ and $(a, b, 0)$ are equivalent.

(c) If $k$ is a scalar and $\mathbf{v}$ is a vector, then $\mathbf{v}$ and $k\mathbf{v}$ are parallel if and only if $k \ge 0$.

(d) The vectors $\mathbf{v} + (\mathbf{u} + \mathbf{w})$ and $(\mathbf{w} + \mathbf{v}) + \mathbf{u}$ are the same.

(e) If $\mathbf{u} + \mathbf{v} = \mathbf{u} + \mathbf{w}$, then $\mathbf{v} = \mathbf{w}$.

(f) If $a$ and $b$ are scalars such that $a\mathbf{u} + b\mathbf{v} = \mathbf{0}$, then $\mathbf{u}$ and $\mathbf{v}$ are parallel vectors.

(g) Collinear vectors with the same length are equal.

(h) If $(a, b, c) + (x, y, z) = (x, y, z)$, then $(a, b, c)$ must be the zero vector.

(i) If $k$ and $m$ are scalars and $\mathbf{u}$ and $\mathbf{v}$ are vectors, then $(k + m)(\mathbf{u} + \mathbf{v}) = k\mathbf{u} + m\mathbf{v}$.

(j) If the vectors $\mathbf{v}$ and $\mathbf{w}$ are given, then the vector equation $3(2\mathbf{v} - \mathbf{x}) = 5\mathbf{x} - 4\mathbf{w} + \mathbf{v}$ can be solved for $\mathbf{x}$.

(k) The linear combinations $a_1\mathbf{v}_1 + a_2\mathbf{v}_2$ and $b_1\mathbf{v}_1 + b_2\mathbf{v}_2$ can only be equal if $a_1 = b_1$ and $a_2 = b_2$.

## Hint

For a statement of the form "must" or "only if", look for a single counterexample; for an identity, expand both sides.

## Solution

(a) False. Equivalent vectors need only have the same length and direction; their initial points may differ.

(b) False. $(a, b)$ lies in $\mathbb{R}^2$ and $(a, b, 0)$ in $\mathbb{R}^3$, so they are vectors in different spaces.

(c) False. For $k < 0$, $k\mathbf{v}$ is a scalar multiple of $\mathbf{v}$ and hence parallel, just oppositely directed; also $k = 0$ gives the zero vector, which the text regards as parallel to every vector. For example $\mathbf{v} = (1, 0)$ and $k = -1$ give $(-1, 0)$, parallel to $(1, 0)$.

(d) True. Both equal $\mathbf{u} + \mathbf{v} + \mathbf{w}$ by commutativity and associativity of vector addition.

(e) True. Add $-\mathbf{u}$ to both sides.

(f) False. Taking $a = b = 0$ gives $a\mathbf{u} + b\mathbf{v} = \mathbf{0}$ for any two vectors, even nonparallel ones such as $\mathbf{u} = (1, 0)$ and $\mathbf{v} = (0, 1)$.

(g) False. Collinear vectors of the same length can be oppositely directed, for example $(1, 0)$ and $(-1, 0)$.

(h) True. Subtracting $(x, y, z)$ from both sides gives $(a, b, c) = (0, 0, 0)$.

(i) False. The left side expands to $k\mathbf{u} + k\mathbf{v} + m\mathbf{u} + m\mathbf{v}$, which differs from $k\mathbf{u} + m\mathbf{v}$; for example with $k = m = 1$, $\mathbf{u} = (1, 0)$, $\mathbf{v} = (0, 1)$ the left side is $(2, 2)$ and the right side is $(1, 1)$.

(j) True. The equation rearranges to $8\mathbf{x} = 5\mathbf{v} + 4\mathbf{w}$, so $\mathbf{x} = \tfrac{1}{8}(5\mathbf{v} + 4\mathbf{w})$.

(k) False. If $\mathbf{v}_2 = 2\mathbf{v}_1$, then $\mathbf{v}_1 + \mathbf{v}_2 = 0\mathbf{v}_1 + \tfrac{3}{2}\mathbf{v}_2$, so different coefficient pairs can give the same combination.
