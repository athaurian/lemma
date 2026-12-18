---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q123"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 38
question_label: "38*"
points: null
language: "en"
topics:
  - "strong-induction"
  - "counting-rules"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 364)"
rubric_files: []
references: []
has_diagram: false
has_illegible: false
---

## Problem

Use mathematical induction to show that a rectangular checkerboard with an even number of cells and two squares missing, one white and one black, can be covered by dominoes.

## Hint

Induct on the number of columns of the board: a $2 \times n$ strip has a Hamiltonian cycle, and an $m \times n$ board with $m, n \ge 2$ and $mn$ even has a Hamiltonian cycle. Along a cycle, removing one white and one black square leaves two even paths tileable by dominoes.

## Solution

**Lemma.** An $m \times n$ grid with $m, n \ge 2$ and $mn$ even has a Hamiltonian cycle (a closed tour through all cells moving between side-adjacent cells).

*Proof.* Suppose $n$ is even (otherwise transpose, since then $m$ is even). Row and column indices run from $1$. Start at $(1,1)$ and go down the first column to $(m,1)$, then right to $(m,2)$ and up the second column to $(2,2)$. Move right to $(2,3)$, go down the third column to $(m,3)$, right to $(m,4)$ and up the fourth to $(2,4)$, and continue this zigzag through columns $3, \ldots, n$. Since $n$ is even, the zigzag ends at $(2,n)$. Then move up to $(1,n)$ and left along the top row through $(1,n-1), \ldots, (1,2)$ back to $(1,1)$. Every cell is visited exactly once and the last edge closes the cycle.

**Main argument.** Take such a Hamiltonian cycle $C$ on the full $m \times n$ board and list the cells in the order of the cycle. Consecutive cells alternate colors, so white and black cells alternate around $C$. The two missing squares have opposite colors, say $w$ (white) and $b$ (black). They split $C$ into two arcs. Each arc joins a white cell to a black cell, so each arc contains an odd number of edges and therefore an even number of intermediate cells. Each arc can be tiled by dominoes covering consecutive cells along the arc. Together the two arcs cover all remaining cells.

**Conclusion.** The deficient board is tiled by dominoes.

**Remark.** For a $1 \times n$ strip the statement can fail: from a $1 \times 4$ strip, removing the second and third squares leaves two isolated squares. The argument above covers all boards with at least two rows and two columns.
