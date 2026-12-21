---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q35"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-supp4"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 303 / book p. 289)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Express $\mathbf{v} = (1, 1)$ as a linear combination of $\mathbf{v}_1 = (1, -1)$, $\mathbf{v}_2 = (3, 0)$, and $\mathbf{v}_3 = (2, 1)$ in two different ways.

(b) Explain why this does not violate Theorem 4.4.1.

## Hint

For (a), set one coefficient equal to zero and solve for the other two, then repeat with a different coefficient set to zero. For (b), check whether the three vectors form a basis of $\mathbb{R}^2$.

## Solution

(a) Setting the coefficient of $\mathbf{v}_3$ equal to zero, solve

$$a(1, -1) + b(3, 0) = (1, 1).$$

The second component gives $-a = 1$, so $a = -1$, and then $a + 3b = 1$ gives $b = 2/3$. Hence

$$(1, 1) = -\mathbf{v}_1 + \frac{2}{3}\mathbf{v}_2.$$

Setting the coefficient of $\mathbf{v}_2$ equal to zero, solve

$$a(1, -1) + c(2, 1) = (1, 1).$$

The second component gives $-a + c = 1$, so $c = 1 + a$, and the first gives $a + 2c = 1$. Substituting, $a + 2 + 2a = 1$, so $a = -1/3$ and $c = 2/3$. Hence

$$(1, 1) = -\frac{1}{3}\mathbf{v}_1 + \frac{2}{3}\mathbf{v}_3.$$

(b) Theorem 4.4.1 says that the representation of a vector as a linear combination of the vectors of a basis is unique. The set $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ is not a basis of $\mathbb{R}^2$: it contains three vectors in a space of dimension $2$, so it is linearly dependent. The uniqueness statement applies only to bases, so there is no contradiction.
