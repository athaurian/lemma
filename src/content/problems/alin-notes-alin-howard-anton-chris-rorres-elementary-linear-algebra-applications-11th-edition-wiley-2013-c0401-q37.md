---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q37"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-supp6"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "vector-spaces"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q37.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 413 / book p. 399)"
rubric_files: []
has_diagram: false
---

## Problem

1. Let $R^4$ have the Euclidean inner product.
(a) Find a vector in $R^4$ that is orthogonal to $\mathbf{u}_1 = (1, 0, 0, 0)$ and $\mathbf{u}_4 = (0, 0, 0, 1)$ and makes equal angles with $\mathbf{u}_2 = (0, 1, 0, 0)$ and $\mathbf{u}_3 = (0, 0, 1, 0)$.
(b) Find a vector $\mathbf{x} = (x_1, x_2, x_3, x_4)$ of length 1 that is orthogonal to $\mathbf{u}_1$ and $\mathbf{u}_4$ above and such that the cosine of the angle between $\mathbf{x}$ and $\mathbf{u}_2$ is twice the cosine of the angle between $\mathbf{x}$ and $\mathbf{u}_3$.

## Hint

Orthogonality to $\mathbf{u}_1$ and $\mathbf{u}_4$ forces $x_1 = x_4 = 0$. The cosines with $\mathbf{u}_2$ and $\mathbf{u}_3$ are then $x_2/\|\mathbf{x}\|$ and $x_3/\|\mathbf{x}\|$.

## Solution

(a) Let $\mathbf{x} = (0, a, b, 0)$. The cosines of the angles with $\mathbf{u}_2$ and $\mathbf{u}_3$ are $a/\sqrt{a^2+b^2}$ and $b/\sqrt{a^2+b^2}$, which are equal exactly when $a = b$. Taking $a = b = 1$ gives $\mathbf{x} = (0,1,1,0)$.

(b) Now require $a^2 + b^2 = 1$ and $a = 2b$ (the cosine with $\mathbf{u}_2$ is twice that with $\mathbf{u}_3$). Then $5b^2 = 1$, so $b = 1/\sqrt{5}$ and $a = 2/\sqrt{5}$, giving
$$\mathbf{x} = \left(0, \frac{2}{\sqrt{5}}, \frac{1}{\sqrt{5}}, 0\right).$$
