---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q50"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 47
question_label: "47"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
---

## Problem

47. Prove that an $n \times n$ matrix with complex entries is unitary if and only if the columns of $A$ form an orthonormal set in $\mathbb{C}^{n}$.

## Hint

The $ij$-entry of $A^{*}A$ is $\sum_{k=1}^{n} \overline{a_{ki}} a_{kj}$, which is exactly the complex dot product of columns $i$ and $j$.

## Solution

Let $\mathbf{c}_1, \dots, \mathbf{c}_n$ be the columns of $A$. The $ij$-entry of $A^{*}A$ is
$$(A^{*}A)_{ij} = \sum_{k=1}^{n} \overline{a_{ki}}\,a_{kj}.$$
For $i = j$ this is $\sum_k |a_{ki}|^2 = \|\mathbf{c}_i\|^2$, and for $i \neq j$ it is the complex dot product $\mathbf{c}_i \cdot \mathbf{c}_j$.

If the columns are orthonormal, then $(A^{*}A)_{ij} = \delta_{ij}$, so $A^{*}A = I$ and $A$ is unitary.

Conversely, if $A$ is unitary then $A^{*}A = I$, so for every $i, j$
$$\mathbf{c}_i \cdot \mathbf{c}_j = (A^{*}A)_{ij} = \delta_{ij}.$$
Taking $i = j$ gives $\|\mathbf{c}_i\|^2 = 1$, and taking $i \neq j$ gives $\mathbf{c}_i \cdot \mathbf{c}_j = 0$. Thus the columns are orthonormal.
