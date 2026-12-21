---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q36"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.11 (Computed Tomography)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex1011"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-systems"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 637 / book p. 623)"
rubric_files: []
has_diagram: false
---

## Problem

As stated in the text, the iterates $x_M^{(1)}, x_M^{(2)}, x_M^{(3)}, \ldots$ defined in Algorithm 2 will converge to a unique limit point $x_M^*$ if the vectors $a_1, a_2, \ldots, a_M$ span $R^N$. Show that if this is the case and if the center-of-pixel method is used, then the center of each of the $N$ pixels in the field of view is crossed by at least one of the $M$ beams in the scan.

## Hint

Suppose a pixel center is crossed by no beam, and look at the corresponding coordinate of every vector $a_i$.

## Solution

In the center-of-pixel method, the entry $a_{ij}$ is $1$ if the $i$th beam passes through the center of the $j$th pixel and $0$ otherwise. The $i$th beam equation is
$$a_{i1}x_1 + a_{i2}x_2 + \cdots + a_{iN}x_N = b_i,$$
so $a_i = (a_{i1}, \ldots, a_{iN})^T$ has its $j$th entry equal to $1$ exactly for the pixels whose centers the $i$th beam crosses.

Suppose, for contradiction, that the center of some pixel $j$ is crossed by none of the $M$ beams. Then $a_{ij} = 0$ for every $i = 1, \ldots, M$. Every vector in $\operatorname{span}\{a_1, \ldots, a_M\}$ is a linear combination $\sum_i c_i a_i$ whose $j$th coordinate is
$$\sum_i c_i a_{ij} = \sum_i c_i \cdot 0 = 0.$$
But a vector in $R^N$ whose $j$th coordinate is always $0$ cannot be the standard basis vector $e_j$. Therefore $e_j \notin \operatorname{span}\{a_1, \ldots, a_M\}$, which contradicts the assumption that $a_1, \ldots, a_M$ span $R^N$.

So the center of every pixel is crossed by at least one beam.
