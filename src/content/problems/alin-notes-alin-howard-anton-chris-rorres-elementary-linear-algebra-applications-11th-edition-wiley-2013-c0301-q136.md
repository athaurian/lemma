---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q136"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q136.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 338 / book p. 324)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–2, find $\|\mathbf{u}\|$, $\operatorname{Re}(\mathbf{u})$, $\operatorname{Im}(\mathbf{u})$, and $\overline{\mathbf{u}}$.

2. $\mathbf{u} = (6,\ 1 + 4i,\ 6 - 2i)$

## Hint

Split each component into its real and imaginary parts, and use $\|\mathbf{u}\| = \sqrt{|u_1|^2 + |u_2|^2 + |u_3|^2}$.

## Solution

The components of $\mathbf{u} = (6,\ 1 + 4i,\ 6 - 2i)$ are $u_1 = 6$, $u_2 = 1 + 4i$, and $u_3 = 6 - 2i$.

$$\operatorname{Re}(\mathbf{u}) = (6, 1, 6), \qquad \operatorname{Im}(\mathbf{u}) = (0, 4, -2), \qquad \overline{\mathbf{u}} = (6,\ 1 - 4i,\ 6 + 2i).$$

The norm is

$$\|\mathbf{u}\| = \sqrt{6^2 + (1^2 + 4^2) + (6^2 + (-2)^2)} = \sqrt{36 + 17 + 40} = \sqrt{93}.$$
