---
id: "dm1-notes-mcs-mit-c0713-q41"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 65
question_label: "Problem 15.65"
points: null
language: "en"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q41.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 735 / book p. 727)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.65.

A robot on a point in the 3-D integer lattice can move a unit distance in one positive direction at a time. That is, from position $(x,y,z)$, it can move to either $(x+1,y,z)$, $(x,y+1,z)$ or $(x,y,z+1)$. For any two points $P$ and $Q$ in space, let $n(P,Q)$ denote the number of distinct paths the spacecraft can follow to go from $P$ to $Q$.

Let

$$A = (0,10,20),\quad B = (30,50,70),\quad C = (80,90,100),\quad D = (200,300,400).$$

(a) Express $n(A,B)$ as a single multinomial coefficient.

Answer the following questions with arithmetic expressions involving terms $n(P,Q)$ for $P,Q \in \{A,B,C,D\}$. Do not use numbers.

(b) How many paths from $A$ to $C$ go through $B$?

(c) How many paths from $B$ to $D$ do not go through $C$?

(d) How many paths from $A$ to $D$ go through neither $B$ nor $C$?

## Hint

A path from $P$ to $Q$ splits at any intermediate point, and counts multiply along a concatenation. For "do not go through", subtract the paths that do, using Inclusion-Exclusion for two forbidden points.

## Solution

(a) From $A$ to $B$ the robot makes $30$ steps in $x$, $40$ in $y$ and $50$ in $z$, $120$ steps in all, so

$$n(A,B) = \boxed{\binom{120}{30,40,50}} = \frac{120!}{30!\,40!\,50!}.$$

(b) A path from $A$ to $C$ through $B$ is a path $A\to B$ followed by a path $B\to C$, so there are $\boxed{n(A,B)\,n(B,C)}$.

(c) The paths from $B$ to $D$ that go through $C$ number $n(B,C)\,n(C,D)$, so the paths that avoid $C$ number

$$\boxed{n(B,D) - n(B,C)\,n(C,D)}.$$

(d) Let $N_B$ be the paths $A\to D$ through $B$ and $N_C$ those through $C$. Then $|N_B| = n(A,B)n(B,D)$, $|N_C| = n(A,C)n(C,D)$, and $|N_B\cap N_C| = n(A,B)n(B,C)n(C,D)$ (a path through both points in that order). By Inclusion-Exclusion the paths through neither number

$$\boxed{n(A,D) - n(A,B)n(B,D) - n(A,C)n(C,D) + n(A,B)n(B,C)n(C,D)}.$$
