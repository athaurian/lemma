---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q115"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q115.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 375 / book p. 361)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5–6, find the cosine of the angle between $A$ and $B$ with respect to the standard inner product on $M_{22}$.

5. $A = \begin{bmatrix} 2 & 6 \\ 1 & -3 \end{bmatrix}$, $B = \begin{bmatrix} 3 & 2 \\ 1 & 0 \end{bmatrix}$

## Hint

The standard inner product on $M_{22}$ is the sum of the products of corresponding entries, $\langle A, B\rangle = \operatorname{tr}(B^{T}A)$, and $\cos\theta = \langle A, B\rangle/(\|A\|\,\|B\|)$.

## Solution

Summing the products of corresponding entries,
$$\langle A, B\rangle = 2\cdot 3 + 6\cdot 2 + 1\cdot 1 + (-3)\cdot 0 = 6 + 12 + 1 + 0 = 19.$$
The norms are
$$\|A\| = \sqrt{4 + 36 + 1 + 9} = \sqrt{50} = 5\sqrt{2}, \qquad \|B\| = \sqrt{9 + 4 + 1 + 0} = \sqrt{14}.$$
Hence
$$\cos\theta = \frac{19}{5\sqrt{2}\cdot\sqrt{14}} = \frac{19}{5\sqrt{28}} = \frac{19}{10\sqrt{7}} = \frac{19\sqrt{7}}{70}.$$
