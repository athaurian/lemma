---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q147"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q147.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 338 / book p. 324)"
rubric_files: []
has_diagram: false
references:
  - kind: problem
    label: "Exercise 11"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 338
    excerpt: 'In Exercises 11–12, compute $\mathbf{u}\cdot\mathbf{v}$, $\mathbf{u}\cdot\mathbf{w}$, and $\mathbf{v}\cdot\mathbf{w}$, and show that the vectors satisfy Formula (5) and parts (a), (b), and (c) of Theorem 5.3.3. 11. $\mathbf{u} = (i,\ 2i,\ 3)$, $\mathbf{v} = (4,\ -2i,\ 1 + i)$, $\mathbf{w} = (2 - i,\ 2i,\ 5 + 3i)$, $k = 2i$'
---

## Problem

13. Compute $\overline{(\mathbf{u}\cdot\overline{\mathbf{v}}) - \overline{\mathbf{w}\cdot\mathbf{u}}}$ for the vectors $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ in Exercise 11.

## Hint

Compute the two inner products first, then apply the conjugation last, using $\overline{z_1 - z_2} = \overline{z_1} - \overline{z_2}$.

## Solution

With $\mathbf{u} = (i,\ 2i,\ 3)$, $\mathbf{v} = (4,\ -2i,\ 1 + i)$, and $\mathbf{w} = (2 - i,\ 2i,\ 5 + 3i)$:

$$\mathbf{u}\cdot\overline{\mathbf{v}} = i(4) + 2i(2i) + 3(1 - i) = 4i - 4 + 3 - 3i = 7 + 7i,$$

$$\mathbf{w}\cdot\mathbf{u} = (2 - i)(-i) + 2i(-2i) + (5 + 3i)(3) = (-1 - 2i) + 4 + 15 + 9i = 18 + 7i,$$

so $\overline{\mathbf{w}\cdot\mathbf{u}} = 18 - 7i$. Therefore

$$(\mathbf{u}\cdot\overline{\mathbf{v}}) - \overline{\mathbf{w}\cdot\mathbf{u}} = (7 + 7i) - (18 - 7i) = -11 + 14i,$$

and conjugating,

$$\overline{(\mathbf{u}\cdot\overline{\mathbf{v}}) - \overline{\mathbf{w}\cdot\mathbf{u}}} = -11 - 14i.$$
