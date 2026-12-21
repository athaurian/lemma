---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es31"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q18.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 155 / book p. 141)"
rubric_files: []
has_diagram: false
---

## Problem

18. Let $\mathbf{u} = (2, 1, 0, 1, -1)$ and $\mathbf{v} = (-2, 3, 1, 0, 2)$. Find scalars $a$ and $b$ so that $a\mathbf{u} + b\mathbf{v} = (-8, 8, 3, -1, 7)$.

## Hint

Equate components, solve the resulting linear system for $a$ and $b$, and check the solution in every component.

## Solution

Equating components:

$$\begin{aligned} 2a - 2b &= -8 \\ a + 3b &= 8 \\ b &= 3 \\ a &= -1 \\ -a + 2b &= 7 \end{aligned}$$

The third and fourth equations give $b = 3$ and $a = -1$. The remaining equations check: $2(-1) - 2(3) = -8$, $-1 + 9 = 8$, and $1 + 6 = 7$. Thus $a = -1$ and $b = 3$.
