---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q121"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q121.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 479 / book p. 465)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, determine whether the linear operator $T : \mathbb{R}^n \to \mathbb{R}^n$ is one-to-one. If so, find $T^{-1}(x_1, x_2, \dots, x_n)$.

(a) $T(x_1, x_2, \dots, x_n) = (0, x_1, x_2, \dots, x_{n-1})$

(b) $T(x_1, x_2, \dots, x_n) = (x_n, x_{n-1}, \dots, x_2, x_1)$

(c) $T(x_1, x_2, \dots, x_n) = (x_2, x_3, \dots, x_n, x_1)$

## Hint

Find the kernel of each operator. For (b) and (c) check that the components are only permuted, and invert the permutation.

## Solution

(a) Not one-to-one. The kernel consists of all vectors with $x_1 = x_2 = \dots = x_{n-1} = 0$ and $x_n$ arbitrary, so it contains the nonzero vector $(0, \dots, 0, 1)$.

(b) One-to-one. $T$ reverses the order of the components, and $T \circ T$ is the identity, so $T^{-1} = T$ and
$$T^{-1}(x_1, x_2, \dots, x_n) = (x_n, x_{n-1}, \dots, x_2, x_1).$$

(c) One-to-one. $T$ is the cyclic shift, and its inverse shifts the other way:
$$T^{-1}(x_1, x_2, \dots, x_n) = (x_n, x_1, x_2, \dots, x_{n-1}).$$
Indeed $T(x_n, x_1, \dots, x_{n-1}) = (x_1, x_2, \dots, x_n)$.
