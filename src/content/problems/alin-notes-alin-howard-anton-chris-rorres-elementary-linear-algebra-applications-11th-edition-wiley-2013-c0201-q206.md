---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q206"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.6 (Change of Basis)"
paper_slug: "alin-anton-11e-es46"
question_number: 206
question_label: "14"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 236)"
rubric_files: []
has_diagram: false
---

## Problem

To write the coordinate vector for a vector, it is necessary to specify an order for the vectors in the basis. If $P$ is the transition matrix from a basis $B'$ to a basis $B$, what is the effect on $P$ if we reverse the order of vectors in $B$ from $\mathbf{v}_1, \ldots, \mathbf{v}_n$ to $\mathbf{v}_n, \ldots, \mathbf{v}_1$? What is the effect on $P$ if we reverse the order of vectors in both $B'$ and $B$?

## Hint

Reversing the order of a basis multiplies its coordinate vectors by the reversal permutation matrix $R$.

## Solution

Let $R$ be the permutation matrix that reverses the order of the entries of a coordinate vector.

If only the order in $B$ is reversed, then the new coordinates in $B$ are $R^{-1}[\mathbf{v}]_B = R[\mathbf{v}]_B$, so
$$[\mathbf{v}]_{B,\text{new}} = R P [\mathbf{v}]_{B'}.$$
The effect is to reverse the order of the rows of $P$.

If the order in both bases is reversed, then
$$[\mathbf{v}]_{B,\text{new}} = R P R [\mathbf{v}]_{B',\text{new}},$$
so $P$ is replaced by $RPR$. The effect is to reverse both the rows and the columns of $P$.
