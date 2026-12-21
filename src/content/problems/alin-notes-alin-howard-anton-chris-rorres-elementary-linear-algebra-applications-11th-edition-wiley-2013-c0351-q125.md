---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q125"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q125.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 375 / book p. 361)"
rubric_files: []
has_diagram: false
---

## Problem

If the vectors $u = (1, 2)$ and $v = (2, -4)$ are orthogonal with respect to the weighted Euclidean inner product $\langle u, v\rangle = w_1u_1v_1 + w_2u_2v_2$, what must be true of the weights $w_1$ and $w_2$?

## Hint

Substitute the coordinates into the weighted inner product, set the result equal to zero, and solve for one weight in terms of the other.

## Solution

Orthogonality means
$$\langle u, v\rangle = w_1(1)(2) + w_2(2)(-4) = 2w_1 - 8w_2 = 0.$$
Hence $2w_1 = 8w_2$, that is,
$$w_1 = 4w_2.$$
(For example, $w_1 = 4$ and $w_2 = 1$ give a valid weighted inner product.)
