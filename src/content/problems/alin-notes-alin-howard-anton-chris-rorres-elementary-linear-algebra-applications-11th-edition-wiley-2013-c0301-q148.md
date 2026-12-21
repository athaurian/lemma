---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q148"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q148.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 338 / book p. 324)"
rubric_files: []
has_diagram: false
references:
  - kind: problem
    label: "Exercise 12"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 338
    excerpt: 'In Exercises 11–12, compute $\mathbf{u}\cdot\mathbf{v}$, $\mathbf{u}\cdot\mathbf{w}$, and $\mathbf{v}\cdot\mathbf{w}$, and show that the vectors satisfy Formula (5) and parts (a), (b), and (c) of Theorem 5.3.3. 12. $\mathbf{u} = (1 + i,\ 4,\ 3i)$, $\mathbf{v} = (3,\ -4i,\ 2 + 3i)$, $\mathbf{w} = (1 - i,\ 4i,\ 4 - 5i)$, $k = 1 + i$'
---

## Problem

14. Compute $\overline{(\overline{i\mathbf{u}}\cdot\mathbf{w}) + (\|\mathbf{u}\|\,\mathbf{v})\cdot\mathbf{u}}$ for the vectors $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ in Exercise 12.

## Hint

Work from the inside out: conjugate $i\mathbf{u}$ componentwise, compute the two inner products, and conjugate the final scalar. Use $\|\mathbf{u}\| = \sqrt{\mathbf{u}\cdot\mathbf{u}}$.

## Solution

With $\mathbf{u} = (1 + i,\ 4,\ 3i)$, $\mathbf{v} = (3,\ -4i,\ 2 + 3i)$, and $\mathbf{w} = (1 - i,\ 4i,\ 4 - 5i)$:

$$i\mathbf{u} = (-1 + i,\ 4i,\ -3), \qquad \overline{i\mathbf{u}} = (-1 - i,\ -4i,\ -3).$$

The first inner product:

$$\overline{i\mathbf{u}}\cdot\mathbf{w} = (-1 - i)(1 + i) + (-4i)(-4i) + (-3)(4 + 5i) = (-2i) - 16 + (-12 - 15i) = -28 - 17i.$$

For the second term, $\|\mathbf{u}\| = \sqrt{|1 + i|^2 + 4^2 + |3i|^2} = \sqrt{2 + 16 + 9} = 3\sqrt{3}$, and $\mathbf{v}\cdot\mathbf{u} = \overline{\mathbf{u}\cdot\mathbf{v}} = 12 - 25i$ (from Exercise 12), so

$$(\|\mathbf{u}\|\,\mathbf{v})\cdot\mathbf{u} = \|\mathbf{u}\|(\mathbf{v}\cdot\mathbf{u}) = 3\sqrt{3}(12 - 25i) = 36\sqrt{3} - 75\sqrt{3}\,i.$$

Adding,

$$(\overline{i\mathbf{u}}\cdot\mathbf{w}) + (\|\mathbf{u}\|\,\mathbf{v})\cdot\mathbf{u} = (36\sqrt{3} - 28) + (-17 - 75\sqrt{3})i,$$

and taking the conjugate of the whole expression,

$$\overline{(\overline{i\mathbf{u}}\cdot\mathbf{w}) + (\|\mathbf{u}\|\,\mathbf{v})\cdot\mathbf{u}} = (36\sqrt{3} - 28) + (17 + 75\sqrt{3})i.$$
