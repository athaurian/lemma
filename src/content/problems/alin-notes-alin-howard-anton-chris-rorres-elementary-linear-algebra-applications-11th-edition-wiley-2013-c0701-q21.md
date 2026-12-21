---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.19 (Warps and Morphs)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1019"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 718 / book p. 704)"
rubric_files: []
has_diagram: false
---

## Problem

Let an affine transformation be given by a $2 \times 2$ matrix $M$ and a two-dimensional vector $\mathbf{b}$. Let $\mathbf{v} = c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3$, where $c_1+c_2+c_3 = 1$. Let $\mathbf{w} = M\mathbf{v}+\mathbf{b}$, and let $\mathbf{w}_i = M\mathbf{v}_i+\mathbf{b}$ for $i = 1, 2, 3$. Show that $\mathbf{w} = c_1\mathbf{w}_1+c_2\mathbf{w}_2+c_3\mathbf{w}_3$. (This shows that an affine transformation maps a convex combination of vectors to the same convex combination of the images of the vectors.)

## Hint

Substitute $\mathbf{v} = c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3$ into $\mathbf{w} = M\mathbf{v}+\mathbf{b}$ and use $c_1+c_2+c_3 = 1$ to write $\mathbf{b} = (c_1+c_2+c_3)\mathbf{b}$.

## Solution

By linearity of matrix multiplication,
$$\mathbf{w} = M\mathbf{v}+\mathbf{b} = M(c_1\mathbf{v}_1+c_2\mathbf{v}_2+c_3\mathbf{v}_3)+\mathbf{b} = c_1M\mathbf{v}_1+c_2M\mathbf{v}_2+c_3M\mathbf{v}_3+\mathbf{b}.$$
Since $c_1+c_2+c_3 = 1$, we can write $\mathbf{b} = (c_1+c_2+c_3)\mathbf{b}$, hence
$$\mathbf{w} = c_1(M\mathbf{v}_1+\mathbf{b})+c_2(M\mathbf{v}_2+\mathbf{b})+c_3(M\mathbf{v}_3+\mathbf{b}) = c_1\mathbf{w}_1+c_2\mathbf{w}_2+c_3\mathbf{w}_3.$$
