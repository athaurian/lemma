---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex11"
question_number: 28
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
correct_choice: ["True","False","True","True","False","False","True","False"]
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 24 / book p. 10)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(h) determine whether the statement is true or false, and justify your answer.

(a) A linear system whose equations are all homogeneous must be consistent.

(b) Multiplying a row of an augmented matrix through by zero is an acceptable elementary row operation.

(c) The linear system
$$\begin{aligned} x - y &= 3 \\ 2x - 2y &= k \end{aligned}$$
cannot have a unique solution, regardless of the value of $k$.

(d) A single linear equation with two or more unknowns must have infinitely many solutions.

(e) If the number of equations in a linear system exceeds the number of unknowns, then the system must be inconsistent.

(f) If each equation in a consistent linear system is multiplied through by a constant $c$, then all solutions to the new system can be obtained by multiplying solutions from the original system by $c$.

(g) Elementary row operations permit one row of an augmented matrix to be subtracted from another.

(h) The linear system with corresponding augmented matrix
$$\begin{bmatrix} 2 & -1 & 4 \\ 0 & 0 & -1 \end{bmatrix}$$
is consistent.

## Hint

Look for a counterexample whenever a statement claims that something must happen. Remember that $x = 0$ always solves a homogeneous system.

## Solution

(a) True. All equations are homogeneous, so $x_1 = x_2 = \cdots = 0$ (the trivial solution) always satisfies them.

(b) False. The multiplier of a row must be nonzero. Multiplying by zero destroys information (it can turn $x = 1$ into $0 = 0$).

(c) True. The second equation has twice the first's left side, so the system is either inconsistent (when $k \neq 6$) or has infinitely many solutions (when $k = 6$).

(d) True. A linear equation has at least one nonzero coefficient, so one variable can be solved for in terms of the others, which range freely over infinitely many values.

(e) False. For example $x + y = 2$, $x - y = 0$, $2x = 2$ has three equations in two unknowns and the unique solution $(1, 1)$.

(f) False. Multiplying every equation by $c \neq 0$ does not change the solution set at all, so the solutions of the new system are the original solutions, not $c$ times them. (For $c = 0$ every equation becomes $0 = 0$ and every vector is a solution.) For example $x = 2$ becomes $3x = 6$, whose solution is still $2$, not $6$.

(g) True. Subtracting row $j$ from row $i$ is adding $-1$ times row $j$ to row $i$, which is an elementary row operation.

(h) False. The second row corresponds to $0x_1 + 0x_2 = -1$, which has no solution.