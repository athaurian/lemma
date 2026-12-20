---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q72"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 44
question_label: "TF"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: ["True","False","False","True","True","False","True","False","False"]
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 39 / book p. 25)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(i) determine whether the statement is true or false, and justify your answer.

(a) If a matrix is in reduced row echelon form, then it is also in row echelon form.

(b) If an elementary row operation is applied to a matrix that is in row echelon form, the resulting matrix will still be in row echelon form.

(c) Every matrix has a unique row echelon form.

(d) A homogeneous linear system in $n$ unknowns whose corresponding augmented matrix has a reduced row echelon form with $r$ leading 1's has $n - r$ free variables.

(e) All leading 1's in a matrix in row echelon form must occur in different columns.

(f) If every column of a matrix in row echelon form has a leading 1, then all entries that are not leading 1's are zero.

(g) If a homogeneous linear system of $n$ equations in $n$ unknowns has a corresponding augmented matrix with a reduced row echelon form containing $n$ leading 1's, then the linear system has only the trivial solution.

(h) If the reduced row echelon form of the augmented matrix for a linear system has a row of zeros, then the system must have infinitely many solutions.

(i) If a linear system has more unknowns than equations, then it must have infinitely many solutions.

## Hint

A statement of the form "must" is disproved by one counterexample. Look for matrices that satisfy the hypothesis but break the conclusion.

## Solution

(a) True. Reduced row echelon form is row echelon form with the extra condition that entries above the leading 1's are zero.

(b) False. Multiply a row of $\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$ by 2: the result $\begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$ is no longer in row echelon form, since its leading entry is not 1.

(c) False. Row echelon forms are not unique (only the reduced one is). For example $\begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}$ and $\begin{bmatrix} 1 & \frac{7}{2} \\ 0 & 1 \end{bmatrix}$ are both row echelon forms of $\begin{bmatrix} 1 & 3 \\ 2 & 7 \end{bmatrix}$.

(d) True. With $n$ unknowns and $r$ leading 1's there are $r$ leading variables and $n - r$ free ones (Theorem 1.2.1).

(e) True. In row echelon form, the leading 1 of each nonzero row lies strictly to the right of the leading 1 above it, hence all are in different columns.

(f) False. $\begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$ is in row echelon form, every column has a leading 1, but the entry 2 is not a leading 1 and is nonzero.

(g) True. With $n$ leading 1's in $n$ unknowns the coefficient part reduces to the identity, so the only solution is $x_1 = \cdots = x_n = 0$.

(h) False. $\begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 3 \\ 0 & 0 & 0 \end{bmatrix}$ has a zero row but corresponds to a consistent system with the unique solution $(2, 3)$.

(i) False. It may be inconsistent: $x + y + z = 1$ and $x + y + z = 2$ has 3 unknowns and 2 equations and no solution.