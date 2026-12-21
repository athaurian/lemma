---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es31"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 155 / book p. 141)"
rubric_files: []
has_diagram: false
---

## Problem

17. Let $\mathbf{u} = (1, -1, 3, 5)$ and $\mathbf{v} = (2, 1, 0, -3)$. Find scalars $a$ and $b$ so that $a\mathbf{u} + b\mathbf{v} = (1, -4, 9, 18)$.

## Hint

Equate the four components to get a linear system in $a$ and $b$; two components determine them and the rest check the result.

## Solution

Equating components:

$$\begin{aligned} a + 2b &= 1 \\ -a + b &= -4 \\ 3a &= 9 \\ 5a - 3b &= 18 \end{aligned}$$

The third equation gives $a = 3$, and the first then gives $b = -1$. Both remaining equations hold: $-3 + (-1) = -4$ and $15 + 3 = 18$. Thus $a = 3$ and $b = -1$.
