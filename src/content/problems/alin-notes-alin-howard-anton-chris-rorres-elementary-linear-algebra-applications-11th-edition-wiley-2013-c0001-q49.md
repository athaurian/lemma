---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q49"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q49.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 37 / book p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

Solve the linear system by any method.

$$\begin{aligned} 2I_1 - I_2 + 3I_3 + 4I_4 &= 9 \\ I_1 - 2I_3 + 7I_4 &= 11 \\ 3I_1 - 3I_2 + I_3 + 5I_4 &= 8 \\ 2I_1 + I_2 + 4I_3 + 4I_4 &= 10 \end{aligned}$$

## Hint

Eliminate $I_1$ with the second equation, which has coefficient 1, then reduce the remaining three equations in $I_2, I_3, I_4$.

## Solution

Solving the second equation for $I_1 = 11 + 2I_3 - 7I_4$ and substituting into the other three gives
$$\begin{aligned} -I_2 + 7I_3 - 10I_4 &= -13 \\ -3I_2 + 7I_3 - 16I_4 &= -25 \\ I_2 + 8I_3 - 10I_4 &= -12 \end{aligned}$$
From the first, $I_2 = 7I_3 - 10I_4 + 13$. Substituting into the third:
$$(7I_3 - 10I_4 + 13) + 8I_3 - 10I_4 = -12 \quad\Longrightarrow\quad 15I_3 - 20I_4 = -25.$$
Substituting into the second:
$$-3(7I_3 - 10I_4 + 13) + 7I_3 - 16I_4 = -25 \quad\Longrightarrow\quad -14I_3 + 14I_4 = 14.$$
The second relation gives $I_4 = I_3 + 1$, and the first then gives $3I_3 - 4I_4 = -5$, so $I_3 = 1$ and $I_4 = 2$. Then $I_2 = 7 - 20 + 13 = 0$ and $I_1 = 11 + 2 - 14 = -1$. Solution: $(I_1, I_2, I_3, I_4) = (-1, 0, 1, 2)$.