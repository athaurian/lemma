---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q43"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q43.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 37 / book p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

Solve the given linear system by any method.

$$\begin{aligned} 2x_1 + x_2 + 3x_3 &= 0 \\ x_1 + 2x_2 &= 0 \\ x_2 + x_3 &= 0 \end{aligned}$$

## Hint

Use the second and third equations to express $x_1$ and $x_3$ through $x_2$, then substitute into the first.

## Solution

From $x_1 + 2x_2 = 0$ we get $x_1 = -2x_2$, and from $x_2 + x_3 = 0$ we get $x_3 = -x_2$. Substituting into the first equation:
$$2(-2x_2) + x_2 + 3(-x_2) = -6x_2 = 0 \;\Longrightarrow\; x_2 = 0.$$
Hence $x_1 = x_2 = x_3 = 0$: the system has only the trivial solution.