---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex65"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 407 / book p. 393)"
rubric_files: []
references:
  - kind: section
    label: "Equation (3), Section 6.5"
    id: null
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 402
    excerpt: "$M = \\begin{bmatrix} 1 & x_1 \\\\ 1 & x_2 \\\\ \\vdots & \\vdots \\\\ 1 & x_n \\end{bmatrix}$"
has_diagram: false
---

## Problem

7. Prove that the matrix $M$ in Equation (3) has linearly independent columns if and only if at least two of the numbers $x_1, x_2, \dots, x_n$ are distinct.

## Hint

The two columns are $\mathbf{1} = (1,\dots,1)^T$ and $\mathbf{x} = (x_1,\dots,x_n)^T$. A dependence $c_0\mathbf{1} + c_1\mathbf{x} = \mathbf{0}$ makes the linear polynomial $c_0 + c_1t$ vanish at every $x_i$.

## Solution

Write the two columns as $\mathbf{1}$ and $\mathbf{x}$. They are dependent exactly when there are constants $c_0, c_1$, not both zero, with $c_0 + c_1x_i = 0$ for every $i$.

If all $x_i$ are equal to some value $x$, then $\mathbf{x} = x\mathbf{1}$, so the columns are dependent.

Conversely, if at least two of the numbers are distinct, say $x_i \neq x_j$, suppose $c_0 + c_1x_k = 0$ for all $k$. Subtracting the equations for $i$ and $j$ gives $c_1(x_i - x_j) = 0$, hence $c_1 = 0$, and then $c_0 = 0$. So the columns are independent.
