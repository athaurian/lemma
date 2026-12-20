---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q57"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q57.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 38 / book p. 24)"
rubric_files: []
has_diagram: false
---

## Problem

Solve the following system, where $a$, $b$, and $c$ are constants.

$$\begin{aligned} 2x + y &= a \\ 3x + 6y &= b \end{aligned}$$

## Hint

Solve the first equation for $y$ and substitute into the second, keeping $a$ and $b$ symbolic.

## Solution

From $2x + y = a$ we get $y = a - 2x$. Substituting into $3x + 6y = b$:
$$3x + 6(a - 2x) = -9x + 6a = b \;\Longrightarrow\; x = \frac{6a - b}{9}.$$
Then
$$y = a - 2\cdot\frac{6a - b}{9} = \frac{9a - 12a + 2b}{9} = \frac{2b - 3a}{9}.$$
The coefficient determinant $2 \cdot 6 - 1 \cdot 3 = 9$ is nonzero, so this is the unique solution.