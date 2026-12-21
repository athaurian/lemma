---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.12 (Fractals)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1012"
question_number: 13
question_label: "T1"
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 653 / book p. 639)"
rubric_files: []
has_diagram: false
---

## Problem

Use similitudes of the form
$$T_i\begin{bmatrix} x \\ y \\ z \end{bmatrix}=\frac{1}{3}\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix}+\begin{bmatrix} a_i \\ b_i \\ c_i \end{bmatrix}$$
to show that the Menger sponge (see Exercise 10) is the set $S$ satisfying
$$S=\bigcup_{i=1}^{20}T_i(S)$$
for appropriately chosen similitudes $T_i$ (for $i=1,2,3,\ldots,20$). Determine these similitudes by determining the collection of $3\times 1$ matrices
$$\left\{\begin{bmatrix} a_i \\ b_i \\ c_i \end{bmatrix}\ \text{for}\ i=1,2,3,\ldots,20\right\}.$$

## Hint

In the $3\times 3\times 3$ subdivision of the cube, a subcube survives unless at least two of its coordinates are the middle third. Enumerate the allowed offset triples.

## Solution

Take $T_i(\mathbf{x})=\frac{1}{3}\mathbf{x}+\mathbf{u}_i$ with $\mathbf{u}_i=(a_i,b_i,c_i)$, where each coordinate is $0$, $1/3$, or $2/3$. The Menger sponge is obtained by removing the subcubes with at least two coordinates equal to $1/3$, so the offsets are exactly the triples with **at most one** coordinate equal to $1/3$. There are $27-7=20$ of them:

- no coordinate equal to $1/3$ ($2^{3}=8$): $(0,0,0)$, $(0,0,2/3)$, $(0,2/3,0)$, $(0,2/3,2/3)$, $(2/3,0,0)$, $(2/3,0,2/3)$, $(2/3,2/3,0)$, $(2/3,2/3,2/3)$.
- only the first coordinate equal to $1/3$: $(1/3,0,0)$, $(1/3,0,2/3)$, $(1/3,2/3,0)$, $(1/3,2/3,2/3)$.
- only the second coordinate equal to $1/3$: $(0,1/3,0)$, $(0,1/3,2/3)$, $(2/3,1/3,0)$, $(2/3,1/3,2/3)$.
- only the third coordinate equal to $1/3$: $(0,0,1/3)$, $(0,2/3,1/3)$, $(2/3,0,1/3)$, $(2/3,2/3,1/3)$.

These $20$ maps are contractions, so by Theorem 10.12.1 there is a unique compact set $S$ with $S=\bigcup_{i=1}^{20}T_i(S)$. A point $\mathbf{x}=(x,y,z)\in[0,1]^{3}$ lies in $S$ exactly when, in its base-3 expansion, no two coordinates ever have digit $1$ in the same position: the first digit triple selects the offset $\mathbf{u}_i$, and the tail must itself lie in $S$. This is precisely the Menger sponge construction (remove the cubes with two middle coordinates at every stage), so $S$ is the Menger sponge.

Since $k=20$ and $s=1/3$, the dimension is $\ln 20/\ln 3\approx 2.726$, consistent with Exercise 10.

## Verification

The script `pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q13.py` enumerates the allowed offsets, checks there are exactly $20$, and checks that they are the triples with at most one middle coordinate.
