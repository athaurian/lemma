---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q29"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.4, Exercise Set 10.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es104"
question_number: 10
question_label: "T2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q29.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 574 / book p. 560)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure Ex-T2 is embedded as a monochrome raster crop of the source page to preserve the exact door layout of the nine-room box."
---

## Problem

T2. A mouse is placed in a box with nine rooms as shown in the accompanying figure. Assume that it is equally likely that the mouse goes through any door in the room or stays in the room.

![Nine-room box arranged as a three by three grid, rooms numbered 1 to 9, with doors between orthogonally adjacent rooms and a mouse in room 5](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q29-fig1-fallback.png)

(a) Construct the $9 \times 9$ transition matrix for this problem and show that it is regular.

(b) Determine the steady-state vector for the matrix.

(c) Use a symmetry argument to show that this problem may be solved using only a $3 \times 3$ matrix.

## Hint

Each room connects to the rooms sharing a door with it, and the mouse may also stay. A corner room has two doors, an edge room three, and the center four, and the mouse chooses among the doors plus staying with equal probability.

## Solution

(a) Number the rooms as in the figure. If a room has $d$ doors, the mouse has $d + 1$ equally likely choices: one for each door and one for staying. Ordering the states $1, \ldots, 9$, the transition matrix is
$$P = \begin{bmatrix} 1/3 & 1/4 & 0 & 1/4 & 0 & 0 & 0 & 0 & 0 \\ 1/3 & 1/4 & 1/3 & 0 & 1/5 & 0 & 0 & 0 & 0 \\ 0 & 1/4 & 1/3 & 0 & 0 & 1/4 & 0 & 0 & 0 \\ 1/3 & 0 & 0 & 1/4 & 1/5 & 0 & 1/3 & 0 & 0 \\ 0 & 1/4 & 0 & 1/4 & 1/5 & 1/4 & 0 & 1/4 & 0 \\ 0 & 0 & 1/3 & 0 & 1/5 & 1/4 & 0 & 0 & 1/3 \\ 0 & 0 & 0 & 1/4 & 0 & 0 & 1/3 & 1/4 & 0 \\ 0 & 0 & 0 & 0 & 1/5 & 0 & 1/3 & 1/4 & 1/3 \\ 0 & 0 & 0 & 0 & 0 & 1/4 & 0 & 1/4 & 1/3 \end{bmatrix}.$$
Every column sums to 1. Its fourth power has all entries positive (the largest graph distance between rooms is 4, from corner to opposite corner), so $P$ is regular.

(b) Solving $(I - P)q = 0$ with the entries of $q$ summing to 1 gives
$$q = \begin{bmatrix} 1/11 \\ 4/33 \\ 1/11 \\ 4/33 \\ 5/33 \\ 4/33 \\ 1/11 \\ 4/33 \\ 1/11 \end{bmatrix} \approx \begin{bmatrix} .0909 \\ .1212 \\ .0909 \\ .1212 \\ .1515 \\ .1212 \\ .0909 \\ .1212 \\ .0909 \end{bmatrix}:$$
each corner room has probability $\frac{1}{11}$, each edge room $\frac{4}{33}$, and the center $\frac{5}{33}$.

(c) The box is symmetric under the reflections and rotations of the square, so all four corners must have equal long-run probability, all four edges must have equal long-run probability, and the center stands alone. Grouping the rooms into these three classes, the transition probabilities between classes are read off (for example, from a corner the mouse goes to an edge with probability $2/3$ and stays in a corner with probability $1/3$):
$$P_{\text{red}} = \begin{bmatrix} 1/3 & 1/2 & 0 \\ 2/3 & 1/4 & 4/5 \\ 0 & 1/4 & 1/5 \end{bmatrix},$$
where the classes are ordered corner, edge, center. Its steady-state vector is
$$\pi = \begin{bmatrix} 4/11 \\ 16/33 \\ 5/33 \end{bmatrix}.$$
Dividing by the class sizes $4, 4, 1$ gives exactly the per-room probabilities of part (b).
