---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q55"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q55.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 38 / book p. 24)"
rubric_files: []
has_diagram: false
---

## Problem

What condition, if any, must $a$, $b$, and $c$ satisfy for the linear system to be consistent?

$$\begin{aligned} x + 3y - z &= a \\ x + y + 2z &= b \\ 2y - 3z &= c \end{aligned}$$

## Hint

Check whether the coefficient row of the third equation is a combination of the first two rows. If it is, the same combination must hold for the constants.

## Solution

The left side of the third equation is the first equation minus the second:
$$(x + 3y - z) - (x + y + 2z) = 2y - 3z.$$
So if the first two equations hold, the third can hold only when $c = a - b$. Conversely, when $c = a - b$ the third equation is the difference of the first two and adds nothing, so the system is consistent. The condition is
$$a - b - c = 0.$$