---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q173"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q173.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 194 / book p. 180)"
rubric_files: []
has_diagram: false
---

## Problem

28. Use the cross product to find the sine of the angle between the vectors $\mathbf{u} = (2, 3, -6)$ and $\mathbf{v} = (2, 3, 6)$.

## Hint

$\sin\theta = \dfrac{\lVert\mathbf{u}\times\mathbf{v}\rVert}{\lVert\mathbf{u}\rVert\lVert\mathbf{v}\rVert}$.

## Solution

$\mathbf{u}\times\mathbf{v} = (18 + 18,\ -12 - 12,\ 6 - 6) = (36, -24, 0)$, with norm $\sqrt{1296 + 576} = \sqrt{1872} = 12\sqrt{13}$.

$\lVert\mathbf{u}\rVert = \lVert\mathbf{v}\rVert = \sqrt{4 + 9 + 36} = 7$. Hence

$$\sin\theta = \frac{12\sqrt{13}}{49}.$$
