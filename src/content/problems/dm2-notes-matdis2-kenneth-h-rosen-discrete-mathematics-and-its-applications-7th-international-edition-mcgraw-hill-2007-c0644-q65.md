---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q65"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 65
question_label: "9.6 #65"
points: null
language: "en"
topics:
  - "relations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q65.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 653 / book p. 632)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

65. Find all possible orders for completing the tasks in the development project in Example 27.

## Hint

The Hasse diagram of Example 27 has $A$ and $C$ below $B$, $E$ below $F$, and $B$ below $D$ and $F$, with $D$ below $G$ and $F$ below $G$. Enumerate the orderings that put each task after all tasks below it.

## Solution

The covering relation is $A \prec B$, $C \prec B$, $B \prec D$, $D \prec G$, $B \prec F$, $F \prec G$, $E \prec F$. The twelve compatible orders are:

$$
\begin{gathered}
A, C, B, D, E, G, F \\
A, C, B, D, G, E, F \\
A, C, B, E, D, G, F \\
A, C, E, B, D, G, F \\
A, E, C, B, D, G, F \\
C, A, B, D, E, G, F \\
C, A, B, D, G, E, F \\
C, A, B, E, D, G, F \\
C, A, E, B, D, G, F \\
C, E, A, B, D, G, F \\
E, A, C, B, D, G, F \\
E, C, A, B, D, G, F
\end{gathered}
$$
