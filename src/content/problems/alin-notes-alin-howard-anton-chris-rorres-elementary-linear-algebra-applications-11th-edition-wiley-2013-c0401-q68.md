---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q68"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q68.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 421 / book p. 407)"
rubric_files: []
has_diagram: false
---

## Problem

11. What conditions must $a$ and $b$ satisfy for the matrix
$$\begin{bmatrix} a+b & b-a \\ a-b & b+a \end{bmatrix}$$
to be orthogonal?

## Hint

Compute the two column norms and the column dot product.

## Solution

Let $A = \begin{bmatrix} a+b & b-a \\ a-b & b+a \end{bmatrix}$. The columns are $\mathbf{c}_1 = (a+b, a-b)$ and $\mathbf{c}_2 = (b-a, b+a)$. Then
$$\|\mathbf{c}_1\|^2 = (a+b)^2 + (a-b)^2 = 2a^2 + 2b^2 = \|\mathbf{c}_2\|^2,$$
and
$$\mathbf{c}_1\cdot\mathbf{c}_2 = (a+b)(b-a) + (a-b)(b+a) = (b^2-a^2) + (a^2-b^2) = 0.$$
The dot product is automatically zero, and the common norm equals 1 exactly when
$$a^2 + b^2 = \frac{1}{2}.$$
This is the required condition.
