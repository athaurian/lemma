---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.2, Exercise Set 10.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es102"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 553 / book p. 539)"
rubric_files: []
has_diagram: false
---

## Problem

This problem in part (a) is known as the "Flower of Thymaridas," named after a Pythagorean of the fourth century B.C.

(a) Given the $n$ numbers $a_1, a_2, \ldots, a_n$, solve for $x_1, x_2, \ldots, x_n$ in the following linear system:
$$\begin{aligned} x_1 + x_2 + \cdots + x_n &= a_1 \\ x_1 + x_2 &= a_2 \\ x_1 + x_3 &= a_3 \\ &\vdots \\ x_1 + x_n &= a_n \end{aligned}$$

(b) Identify a problem in this exercise set that fits the pattern in part (a), and solve it using your general solution.

## Hint

Add the last $n-1$ equations and use the first one to replace $x_2 + \cdots + x_n$.

## Solution

(a) From the equations $x_1 + x_j = a_j$ for $j = 2, \ldots, n$, summing over $j$ gives
$$(n-1)x_1 + (x_2 + \cdots + x_n) = a_2 + \cdots + a_n.$$
The first equation says $x_2 + \cdots + x_n = a_1 - x_1$, so
$$(n-1)x_1 + a_1 - x_1 = a_2 + \cdots + a_n,$$
that is,
$$(n-2)x_1 = a_2 + \cdots + a_n - a_1, \qquad x_1 = \frac{a_2 + \cdots + a_n - a_1}{n-2}.$$
Then $x_j = a_j - x_1$ for $j = 2, \ldots, n$. (For $n = 2$ the system is degenerate: the two equations coincide, and there is a free parameter.)

(b) Problem 7(b), the crown of 60 minae, fits exactly. Taking $x_1$ = gold, $x_2$ = brass, $x_3$ = tin, $x_4$ = iron, the statements give
$$x_1 + x_2 + x_3 + x_4 = 60, \quad x_1 + x_2 = 40, \quad x_1 + x_3 = 45, \quad x_1 + x_4 = 36,$$
since $\frac23 \cdot 60 = 40$, $\frac34 \cdot 60 = 45$, and $\frac35 \cdot 60 = 36$. With $n = 4$,
$$x_1 = \frac{40 + 45 + 36 - 60}{2} = \frac{61}{2},$$
and then brass $= \frac{19}{2}$, tin $= \frac{29}{2}$, iron $= \frac{11}{2}$. These sum to $60$, as required.
