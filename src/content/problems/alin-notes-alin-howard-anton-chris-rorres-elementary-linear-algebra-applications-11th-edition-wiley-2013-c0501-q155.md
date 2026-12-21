---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q155"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es101"
question_number: 15
question_label: "T2"
language: "en"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q155.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 547 / book p. 533)"
rubric_files: []
has_diagram: false
---

## Problem

(a) A hyperplane in the $n$-dimensional Euclidean space $R^n$ has an equation of the form
\[a_1x_1 + a_2x_2 + a_3x_3 + \dots + a_nx_n + a_{n+1} = 0\]
where $a_i$, $i = 1, 2, 3, \dots, n+1$, are constants, not all zero, and $x_i$, $i = 1, 2, 3, \dots, n$, are variables for which $(x_1, x_2, x_3, \dots, x_n) \in R^n$.

A point $(x_{10}, x_{20}, x_{30}, \dots, x_{n0}) \in R^n$ lies on this hyperplane if
\[a_1x_{10} + a_2x_{20} + a_3x_{30} + \dots + a_nx_{n0} + a_{n+1} = 0.\]
Given that the $n$ points $(x_{1i}, x_{2i}, x_{3i}, \dots, x_{ni})$, $i = 1, 2, 3, \dots, n$, lie on this hyperplane and that they uniquely determine the equation of the hyperplane, show that the equation of the hyperplane can be written in determinant form as
\[\begin{vmatrix} x_1 & x_2 & x_3 & \cdots & x_n & 1 \\ x_{11} & x_{21} & x_{31} & \cdots & x_{n1} & 1 \\ x_{12} & x_{22} & x_{32} & \cdots & x_{n2} & 1 \\ \vdots & \vdots & \vdots & & \vdots & \vdots \\ x_{1n} & x_{2n} & x_{3n} & \cdots & x_{nn} & 1 \end{vmatrix} = 0.\]

(b) Determine the equation of the hyperplane in $R^9$ that goes through the following nine points:
\[(1, 2, 3, 4, 5, 6, 7, 8, 9), \quad (2, 3, 4, 5, 6, 7, 8, 9, 1), \quad (3, 4, 5, 6, 7, 8, 9, 1, 2),\]
\[(4, 5, 6, 7, 8, 9, 1, 2, 3), \quad (5, 6, 7, 8, 9, 1, 2, 3, 4), \quad (6, 7, 8, 9, 1, 2, 3, 4, 5),\]
\[(7, 8, 9, 1, 2, 3, 4, 5, 6), \quad (8, 9, 1, 2, 3, 4, 5, 6, 7), \quad (9, 1, 2, 3, 4, 5, 6, 7, 8).\]

## Hint

For (a), treat the $n+1$ coefficients $a_i$ as unknowns and add the equation at the general point. For (b), notice that every given point has coordinate sum $45$.

## Solution

(a) The coefficients $a_1, \dots, a_{n+1}$ satisfy $n+1$ homogeneous equations: one for each of the $n$ points and one for the general point $(x_1, \dots, x_n)$. A nontrivial solution exists exactly when the determinant of the $(n+1) \times (n+1)$ coefficient matrix vanishes, which is the displayed determinant. If the $n$ points determine the hyperplane uniquely, the solution is unique up to a scalar, so the determinant equation is the hyperplane's equation. It vanishes at each point because the first row then equals the corresponding point row.

(b) Each of the nine points satisfies
\[x_1 + x_2 + \dots + x_9 = 1 + 2 + \dots + 9 = 45.\]
So the hyperplane is
\[x_1 + x_2 + x_3 + x_4 + x_5 + x_6 + x_7 + x_8 + x_9 = 45.\]
Indeed, the determinant of part (a) with these rows has null space spanned by $(-1, -1, \dots, -1, 45)$, giving the same equation.
