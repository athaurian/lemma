---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q67"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch1sup"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 117)"
rubric_files: []
has_diagram: false
---

## Problem

Assuming that the stated inverses exist, prove the following equalities.

(a) $(C^{-1} + D^{-1})^{-1} = C(C + D)^{-1}D$

(b) $(I + CD)^{-1}C = C(I + DC)^{-1}$

(c) $(C + DD^T)^{-1}D = C^{-1}D(I + D^T C^{-1}D)^{-1}$

## Hint

For (a), multiply $C^{-1} + D^{-1}$ by $C(C + D)^{-1}D$ and show the product is $I$. For (b) compare $C(I + DC)$ with $(I + CD)C$. For (c), factor $C$ out of $C + DD^T$ and use (b).

## Solution

(a) Assume $C$, $D$ and $C + D$ are invertible. Then

$$\begin{aligned} (C^{-1} + D^{-1})C(C + D)^{-1}D &= (I + D^{-1}C)(C + D)^{-1}D \\ &= D^{-1}(D + C)(C + D)^{-1}D \\ &= D^{-1}D = I, \end{aligned}$$

and similarly

$$\begin{aligned} C(C + D)^{-1}D(C^{-1} + D^{-1}) &= C(C + D)^{-1}(DC^{-1} + I) \\ &= C(C + D)^{-1}(D + C)C^{-1} \\ &= CC^{-1} = I. \end{aligned}$$

A matrix with a two-sided inverse is invertible, and the inverse of $C^{-1} + D^{-1}$ is unique, so (a) holds.

(b) Assume $I + CD$ and $I + DC$ are invertible. By distributivity,

$$C(I + DC) = C + CDC = (I + CD)C.$$

Multiply on the left by $(I + CD)^{-1}$ and on the right by $(I + DC)^{-1}$:

$$(I + CD)^{-1}C = C(I + DC)^{-1}.$$

(c) Assume $C$ is invertible and that $C + DD^T$ and $I + D^T C^{-1}D$ are invertible. Factoring out $C$,

$$C + DD^T = C(I + C^{-1}DD^T),$$

so

$$(C + DD^T)^{-1}D = (I + C^{-1}DD^T)^{-1}C^{-1}D.$$

Apply part (b) with $C$ replaced by $C^{-1}D$ and $D$ replaced by $D^T$:

$$(I + C^{-1}DD^T)^{-1}C^{-1}D = C^{-1}D(I + D^T C^{-1}D)^{-1}.$$

Combining the two displays proves (c).
