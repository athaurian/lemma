---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q36"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q36.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 37 / book p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

Solve the linear system by Gaussian elimination.

$$\begin{aligned} -2b + 3c &= 1 \\ 3a + 6b - 3c &= -2 \\ 6a + 6b + 3c &= 5 \end{aligned}$$

## Hint

Eliminate $a$ between the last two equations, then combine with the first.

## Solution

From the first equation $b = \frac{3c - 1}{2}$. The second gives $a = \frac{1 - 6c}{3}$. Substituting both into the third:
$$6\cdot\frac{1 - 6c}{3} + 6\cdot\frac{3c - 1}{2} + 3c = 5 \;\Longrightarrow\; (2 - 12c) + (9c - 3) + 3c = 5 \;\Longrightarrow\; -1 = 5,$$
a contradiction. The system is inconsistent, so it has no solution.