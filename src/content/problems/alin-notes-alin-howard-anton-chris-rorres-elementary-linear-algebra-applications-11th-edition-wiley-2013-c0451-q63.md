---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q63"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-supp7"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 459 / book p. 445)"
rubric_files: []
has_diagram: false
---

## Problem

11. Show that if $U$ is an $n \times n$ unitary matrix and $|z_1| = |z_2| = \cdots = |z_n| = 1$ then the product
$$U\begin{bmatrix} z_1 & 0 & 0 & \cdots & 0 \\ 0 & z_2 & 0 & \cdots & 0 \\ \vdots & \vdots & \vdots & & \vdots \\ 0 & 0 & 0 & \cdots & z_n \end{bmatrix}$$
is also unitary.

## Hint

A matrix is unitary when $MM^* = I$. Write $M = UD$ with $D = \operatorname{diag}(z_1, \ldots, z_n)$ and use $(UD)^* = D^*U^*$ together with $D D^* = I$.

## Solution

Let $D = \operatorname{diag}(z_1, z_2, \ldots, z_n)$ and $M = UD$. Since $|z_j| = 1$ for every $j$,
$$D D^* = \operatorname{diag}(z_1\overline{z}_1, \ldots, z_n\overline{z}_n) = \operatorname{diag}(|z_1|^2, \ldots, |z_n|^2) = I.$$
Using $(UD)^* = D^*U^*$ and the unitarity of $U$ ($U^*U = UU^* = I$),
$$MM^* = (UD)(UD)^* = U D D^* U^* = U U^* = I,$$
and similarly $M^*M = D^*U^*UD = D^*D = I$. Hence $M = UD$ is unitary.
