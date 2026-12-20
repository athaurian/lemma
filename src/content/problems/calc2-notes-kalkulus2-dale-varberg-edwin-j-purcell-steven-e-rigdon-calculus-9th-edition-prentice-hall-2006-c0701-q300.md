---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q300"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 31
question_label: "14.1 Exercise 31"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 744)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that

(a) $\operatorname{div}(\mathbf{F}\times\mathbf{G}) = \mathbf{G}\cdot\operatorname{curl}\mathbf{F} - \mathbf{F}\cdot\operatorname{curl}\mathbf{G}$
(b) $\operatorname{div}(\nabla f\times\nabla g) = 0$

## Hint

Write both fields in components and expand. For (b), use (a) with $\mathbf{F} = \nabla f$ and $\mathbf{G} = \nabla g$.

## Solution

(a) Let $\mathbf{F} = (F_1,F_2,F_3)$ and $\mathbf{G} = (G_1,G_2,G_3)$. Then
$$\mathbf{F}\times\mathbf{G} = (F_2G_3 - F_3G_2,\ F_3G_1 - F_1G_3,\ F_1G_2 - F_2G_1).$$
Expanding the divergence,
$$\operatorname{div}(\mathbf{F}\times\mathbf{G}) = (F_{2x}G_3 + F_2G_{3x} - F_{3x}G_2 - F_3G_{2x}) + (F_{3y}G_1 + F_3G_{1y} - F_{1y}G_3 - F_1G_{3y}) + (F_{1z}G_2 + F_1G_{2z} - F_{2z}G_1 - F_2G_{1z}).$$
Collecting the terms multiplied by $\mathbf{G}$ components,
$$G_1(F_{3y} - F_{2z}) + G_2(F_{1z} - F_{3x}) + G_3(F_{2x} - F_{1y}) = \mathbf{G}\cdot\operatorname{curl}\mathbf{F}.$$
The remaining terms, with signs reversed, are
$$-F_1(G_{3y} - G_{2z}) - F_2(G_{1z} - G_{3x}) - F_3(G_{2x} - G_{1y}) = -\mathbf{F}\cdot\operatorname{curl}\mathbf{G}.$$
This proves the identity.

(b) Apply (a) with $\mathbf{F} = \nabla f$ and $\mathbf{G} = \nabla g$. Since $\operatorname{curl}(\nabla f) = \operatorname{curl}(\nabla g) = \mathbf{0}$,
$$\operatorname{div}(\nabla f\times\nabla g) = \nabla g\cdot\mathbf{0} - \nabla f\cdot\mathbf{0} = 0.$$
