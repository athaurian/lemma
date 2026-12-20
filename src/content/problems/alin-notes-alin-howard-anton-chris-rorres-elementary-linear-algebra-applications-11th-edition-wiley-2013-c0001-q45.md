---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q45"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q45.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 37 / book p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

Solve the given linear system by any method.

$$\begin{aligned} 3x_1 + x_2 + x_3 + x_4 &= 0 \\ 5x_1 - x_2 + x_3 - x_4 &= 0 \end{aligned}$$

## Hint

Two equations in four unknowns leave two free variables. Add and subtract the equations to decouple $x_3$ from $x_2$ and $x_4$.

## Solution

Adding the equations gives $8x_1 + 2x_3 = 0$, so $x_3 = -4x_1$. Subtracting gives $-2x_1 + 2x_2 + 2x_4 = 0$, so $x_2 + x_4 = x_1$. With $x_1 = s$ and $x_4 = t$:
$$x_1 = s, \quad x_2 = s - t, \quad x_3 = -4s, \quad x_4 = t.$$