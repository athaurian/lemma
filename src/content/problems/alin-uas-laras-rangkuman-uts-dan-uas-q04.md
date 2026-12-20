---
id: "alin-uas-laras-rangkuman-uts-dan-uas-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Rangkuman UTS dan UAS Aljabar Linear"
paper_slug: "alin-uas-laras-rangkuman-uts-dan-uas"
question_number: 4
question_label: "Ex."
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-uas-laras-rangkuman-uts-dan-uas-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/[Laras] Rangkuman UTS dan UAS.pdf (p. 4)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Handwritten summary notes by Tengku Laras Mahalayati (NPM 2206081641); no academic year, term, or point weights are printed, so those fields are Unknown or null."
  - "The source is a worked example asking 'Berapa panjang x = (1,1)?' and computing the norm under three different inner products; the statement is verbatim and the computations are the solution."
---

## Problem

Ex. Berapa panjang $\bar{x} = (1,1)$?

① di ruang Euclid:

② def. $\langle \vec{a}, \vec{b} \rangle = 2a_1b_1 + a_2b_2$

③ def. $\langle \vec{a}, \vec{b} \rangle = 20a_1b_1 + 10a_2b_2$

## Hint

The norm comes from the inner product, $\|x\| = \sqrt{\langle x, x \rangle}$. Apply each of the three formulas to $x = (1,1)$.

## Solution

For any inner product, $\|x\| = \sqrt{\langle x, x \rangle}$. With $x = (1,1)$:

① In Euclidean space,
$$\|x\| = \sqrt{1^2 + 1^2} = \sqrt{2}.$$

② With $\langle a,b \rangle = 2a_1b_1 + a_2b_2$,
$$\langle x,x \rangle = 2 \cdot 1 \cdot 1 + 1 \cdot 1 = 3, \qquad \|x\| = \sqrt{3}.$$

③ With $\langle a,b \rangle = 20a_1b_1 + 10a_2b_2$,
$$\langle x,x \rangle = 20 \cdot 1 \cdot 1 + 10 \cdot 1 \cdot 1 = 30, \qquad \|x\| = \sqrt{30}.$$

The formulas in ② and ③ are valid inner products: the diagonal matrices $\operatorname{diag}(2,1)$ and $\operatorname{diag}(20,10)$ are symmetric and positive definite. The example shows that the norm of the same vector depends on the chosen inner product.
