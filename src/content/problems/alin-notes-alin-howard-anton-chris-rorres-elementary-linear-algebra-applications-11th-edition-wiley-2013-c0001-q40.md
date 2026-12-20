---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q40.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 37 / book p. 23)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 8"
    id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q36"
has_diagram: false
---

## Problem

Solve the linear system in Exercise 8 by Gauss-Jordan elimination.

$$\begin{aligned} -2b + 3c &= 1 \\ 3a + 6b - 3c &= -2 \\ 6a + 6b + 3c &= 5 \end{aligned}$$

## Hint

Reduce fully to see the contradictory row: a row $[0\ 0\ 0 \mid d]$ with $d \neq 0$ proves inconsistency.

## Solution

The augmented matrix (columns $a, b, c$) is
$$\begin{bmatrix} 0 & -2 & 3 & 1 \\ 3 & 6 & -3 & -2 \\ 6 & 6 & 3 & 5 \end{bmatrix}.$$
Interchange rows 1 and 2, divide row 1 by 3, and eliminate the entries below the first pivot:
$$\begin{bmatrix} 1 & 2 & -1 & -\frac{2}{3} \\ 0 & -2 & 3 & 1 \\ 0 & -6 & 9 & 9 \end{bmatrix}.$$
Divide row 2 by $-2$, then add 6 times row 2 to row 3:
$$\begin{bmatrix} 1 & 2 & -1 & -\frac{2}{3} \\ 0 & 1 & -\frac{3}{2} & -\frac{1}{2} \\ 0 & 0 & 0 & 6 \end{bmatrix}.$$
The last row says $0 = 6$, so the system is inconsistent and has no solution.