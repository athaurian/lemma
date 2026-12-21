---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q135"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q135.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 338 / book p. 324)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–2, find $\|\mathbf{u}\|$, $\operatorname{Re}(\mathbf{u})$, $\operatorname{Im}(\mathbf{u})$, and $\overline{\mathbf{u}}$.

1. $\mathbf{u} = (2 - i,\ 4i,\ 1 + i)$

## Hint

Split each component into its real and imaginary parts, and use $\|\mathbf{u}\| = \sqrt{\mathbf{u}\cdot\mathbf{u}} = \sqrt{|u_1|^2 + |u_2|^2 + |u_3|^2}$.

## Solution

The components of $\mathbf{u} = (2 - i,\ 4i,\ 1 + i)$ are $u_1 = 2 - i$, $u_2 = 4i$, and $u_3 = 1 + i$.

The real part collects the real part of each component, and the imaginary part collects the coefficient of $i$:

$$\operatorname{Re}(\mathbf{u}) = (2, 0, 1), \qquad \operatorname{Im}(\mathbf{u}) = (-1, 4, 1).$$

The conjugate negates the imaginary part of each component:

$$\overline{\mathbf{u}} = (2 + i,\ -4i,\ 1 - i).$$

The norm is the square root of the sum of the squared moduli:

$$\|\mathbf{u}\| = \sqrt{|2 - i|^2 + |4i|^2 + |1 + i|^2} = \sqrt{(4 + 1) + 16 + (1 + 1)} = \sqrt{23}.$$
