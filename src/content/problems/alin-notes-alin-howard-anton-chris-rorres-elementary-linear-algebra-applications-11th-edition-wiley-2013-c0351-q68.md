---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q68"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q68.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 367 / book p. 353)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17–18, find $\|\mathbf{u}\|$ and $d(\mathbf{u}, \mathbf{v})$ relative to the weighted Euclidean inner product $\langle \mathbf{u}, \mathbf{v} \rangle = 2u_1v_1 + 3u_2v_2$ on $R^2$.

$$\mathbf{u} = (-1, 2) \text{ and } \mathbf{v} = (2, 5)$$

## Hint

Use $\|\mathbf{u}\| = \sqrt{\langle \mathbf{u}, \mathbf{u} \rangle}$ and $d(\mathbf{u}, \mathbf{v}) = \|\mathbf{u} - \mathbf{v}\|$ with the weighted inner product.

## Solution

With $\langle \mathbf{a}, \mathbf{b} \rangle = 2a_1b_1 + 3a_2b_2$:

$$\|\mathbf{u}\| = \sqrt{2(-1)^2 + 3(2)^2} = \sqrt{2 + 12} = \sqrt{14}.$$

Since $\mathbf{u} - \mathbf{v} = (-3, -3)$,

$$d(\mathbf{u}, \mathbf{v}) = \sqrt{2(-3)^2 + 3(-3)^2} = \sqrt{18 + 27} = \sqrt{45} = 3\sqrt{5}.$$
