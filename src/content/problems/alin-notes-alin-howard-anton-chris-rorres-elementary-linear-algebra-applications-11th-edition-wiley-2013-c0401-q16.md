---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex65"
question_number: 8
question_label: "8"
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
    label: "Equation (11), Section 6.5"
    id: null
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 405
    excerpt: "$M = \\begin{bmatrix} 1 & x_1 & x_1^2 & \\cdots & x_1^m \\\\ 1 & x_2 & x_2^2 & \\cdots & x_2^m \\\\ \\vdots & \\vdots & \\vdots & & \\vdots \\\\ 1 & x_n & x_n^2 & \\cdots & x_n^m \\end{bmatrix}$"
has_diagram: false
---

## Problem

8. Prove that the columns of the $n \times (m+1)$ matrix $M$ in Equation (11) are linearly independent if $n > m$ and at least $m+1$ of the numbers $x_1, x_2, \dots, x_n$ are distinct. [Hint: A nonzero polynomial of degree $m$ has at most $m$ distinct roots.]

## Hint

A dependence among the columns gives a polynomial of degree at most $m$ that vanishes at the distinct $x_i$.

## Solution

Suppose a linear combination of the columns vanishes:
$$c_0 + c_1x_i + c_2x_i^2 + \cdots + c_mx_i^m = 0 \quad \text{for every } i.$$
Then the polynomial $p(t) = c_0 + c_1t + \cdots + c_mt^m$ vanishes at each of the $x_i$. If at least $m+1$ of the $x_i$ are distinct, then $p$ has at least $m+1$ distinct roots. A nonzero polynomial of degree at most $m$ has at most $m$ distinct roots, so $p$ must be the zero polynomial: $c_0 = c_1 = \cdots = c_m = 0$. Hence the columns are linearly independent. (The hypothesis $n > m$ guarantees that there are at least $m+1$ data points available.)
