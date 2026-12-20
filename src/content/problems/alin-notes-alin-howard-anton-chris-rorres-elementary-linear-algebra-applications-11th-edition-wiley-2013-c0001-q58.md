---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q58"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q58.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 38 / book p. 24)"
rubric_files: []
has_diagram: false
---

## Problem

Solve the following system, where $a$, $b$, and $c$ are constants.

$$\begin{aligned} x_1 + x_2 + x_3 &= a \\ 2x_1 + 2x_3 &= b \\ 3x_2 + 3x_3 &= c \end{aligned}$$

## Hint

Divide the last two equations by 2 and 3, then subtract them from the first.

## Solution

The second and third equations give $x_1 + x_3 = \frac{b}{2}$ and $x_2 + x_3 = \frac{c}{3}$. Subtracting the first of these from $x_1 + x_2 + x_3 = a$ gives
$$x_2 = a - \frac{b}{2}.$$
Similarly, $x_1 = a - \frac{c}{3}$. Then
$$x_3 = a - x_1 - x_2 = a - \left(a - \frac{c}{3}\right) - \left(a - \frac{b}{2}\right) = \frac{c}{3} - a + \frac{b}{2}.$$
The coefficient determinant is $-6 \neq 0$, so the solution is unique.