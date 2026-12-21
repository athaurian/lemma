---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.2, Exercise Set 10.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es102"
question_number: 9
question_label: "T2"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 554 / book p. 540)"
rubric_files: []
has_diagram: false
---

## Problem

T2. The following problem is from "The Nine Chapters of the Mathematical Art" and determines a homogeneous linear system of five equations in six unknowns. Show that the system has infinitely many solutions, and find the one for which the depth of the well and the lengths of the five ropes are the smallest possible positive integers.

Suppose that five families share a well. Suppose further that

2 of A's ropes are short of the well's depth by one of B's ropes.

3 of B's ropes are short of the well's depth by one of C's ropes.

4 of C's ropes are short of the well's depth by one of D's ropes.

5 of D's ropes are short of the well's depth by one of E's ropes.

6 of E's ropes are short of the well's depth by one of A's ropes.

## Hint

"Short by one rope" means the ropes used plus that one rope just reach the depth. Let $h$ be the depth and $a, b, c, d, e$ the rope lengths, and solve the resulting system for $a, b, c, d, e$ in terms of $h$.

## Solution

Let $h$ be the depth of the well and $a, b, c, d, e$ the lengths of one rope of each family. The statements give
$$\begin{aligned} 2a + b &= h, \\ 3b + c &= h, \\ 4c + d &= h, \\ 5d + e &= h, \\ 6e + a &= h. \end{aligned}$$
This is five homogeneous equations in the six unknowns $a, b, c, d, e, h$, so there are infinitely many solutions. Solving the five equations for $a, b, c, d, e$ in terms of $h$:
$$a = \frac{265}{721}h, \quad b = \frac{191}{721}h, \quad c = \frac{148}{721}h, \quad d = \frac{129}{721}h, \quad e = \frac{76}{721}h.$$
The smallest positive integer solution takes $h = 721$:
$$(a, b, c, d, e, h) = (265, 191, 148, 129, 76, 721).$$
Each equation checks:
$$\begin{aligned} 2(265) + 191 &= 721, & 3(191) + 148 &= 721, \\ 4(148) + 129 &= 721, & 5(129) + 76 &= 721, \\ 6(76) + 265 &= 721. \end{aligned}$$
