---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q184"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 39
question_label: "39"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q184.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 195 / book p. 181)"
rubric_files: []
has_diagram: false
---

## Problem

39. Use the result of Exercise 38 to find the volume of the tetrahedron with vertices $P$, $Q$, $R$, $S$.

(a) $P(-1, 2, 0)$, $Q(2, 1, -3)$, $R(1, 1, 1)$, $S(3, -2, 3)$

(b) $P(0, 0, 0)$, $Q(1, 2, -1)$, $R(3, 4, 0)$, $S(-1, -3, 4)$

## Hint

Take $\mathbf{a} = \overrightarrow{PQ}$, $\mathbf{b} = \overrightarrow{PR}$, $\mathbf{c} = \overrightarrow{PS}$ and apply $V = \tfrac{1}{6}|\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c})|$.

## Solution

(a) $\overrightarrow{PQ} = (3, -1, -3)$, $\overrightarrow{PR} = (2, -1, 1)$, $\overrightarrow{PS} = (4, -4, 3)$.

$$\overrightarrow{PR}\times\overrightarrow{PS} = (1, -2, -4), \qquad \overrightarrow{PQ}\cdot(\overrightarrow{PR}\times\overrightarrow{PS}) = 3 + 2 + 12 = 17,$$

so $V = \tfrac{17}{6}$.

(b) $\overrightarrow{PQ} = (1, 2, -1)$, $\overrightarrow{PR} = (3, 4, 0)$, $\overrightarrow{PS} = (-1, -3, 4)$.

$$\overrightarrow{PR}\times\overrightarrow{PS} = (16, -12, -5), \qquad \overrightarrow{PQ}\cdot(\overrightarrow{PR}\times\overrightarrow{PS}) = 16 - 24 + 5 = -3,$$

so $V = \tfrac{3}{6} = \tfrac{1}{2}$.
