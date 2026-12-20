---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q44"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q44.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 37 / book p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

Solve the given linear system by any method.

$$\begin{aligned} 2x - y - 3z &= 0 \\ -x + 2y - 3z &= 0 \\ x + y + 4z &= 0 \end{aligned}$$

## Hint

Eliminate $x$ using the third equation, which has coefficient 1.

## Solution

From the third equation $x = -y - 4z$. Substitute into the first two:
$$2(-y - 4z) - y - 3z = -3y - 11z = 0, \qquad -(-y - 4z) + 2y - 3z = 3y + z = 0.$$
The second gives $z = -3y$, and then $-3y - 11(-3y) = 30y = 0$, so $y = 0$, $z = 0$, and $x = 0$. Only the trivial solution.