---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q183"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 38
question_label: "38"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 195 / book p. 181)"
rubric_files: []
has_diagram: false
---

## Problem

38. It is a theorem of solid geometry that the volume of a tetrahedron is $\tfrac{1}{3}(\text{area of base})\cdot(\text{height})$. Use this result to prove that the volume of a tetrahedron whose sides are the vectors $\mathbf{a}$, $\mathbf{b}$, and $\mathbf{c}$ is $\tfrac{1}{6}|\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c})|$.

## Hint

Take the base to be the triangle determined by $\mathbf{b}$ and $\mathbf{c}$; its area is $\tfrac{1}{2}\lVert\mathbf{b}\times\mathbf{c}\rVert$, and the height is the length of the projection of $\mathbf{a}$ on $\mathbf{b}\times\mathbf{c}$.

## Solution

Take as base the triangle with sides $\mathbf{b}$ and $\mathbf{c}$. Its area is $\tfrac{1}{2}\lVert\mathbf{b}\times\mathbf{c}\rVert$.

The height $h$ is the length of the projection of $\mathbf{a}$ on the normal $\mathbf{b}\times\mathbf{c}$:

$$h = \frac{|\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c})|}{\lVert\mathbf{b}\times\mathbf{c}\rVert}.$$

Therefore

$$V = \tfrac{1}{3}\left(\tfrac{1}{2}\lVert\mathbf{b}\times\mathbf{c}\rVert\right)\frac{|\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c})|}{\lVert\mathbf{b}\times\mathbf{c}\rVert} = \tfrac{1}{6}|\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c})|.$$
