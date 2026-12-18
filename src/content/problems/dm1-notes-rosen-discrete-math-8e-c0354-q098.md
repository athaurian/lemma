---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q098"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 13
question_label: "13*"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 363)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A jigsaw puzzle is put together by successively joining pieces that fit together into blocks. A move is made each time a piece is added to a block, or when two blocks are joined. Use strong induction to prove that no matter how the moves are carried out, exactly $n-1$ moves are required to assemble a puzzle with $n$ pieces.

## Hint

Each move merges two components into one, so the number of blocks drops from $n$ to $1$ in exactly $n-1$ moves. For the strong inductive step, note that after the first move the board is a puzzle with $n-1$ blocks, so the inductive hypothesis applies.

## Solution

**Answer.** Exactly $\boxed{n-1}$ moves.

**Direct count.** Initially there are $n$ separate pieces (blocks). Each move either adds a piece to a block or joins two blocks, and in both cases the number of blocks decreases by exactly one. To end with one block, exactly $n-1$ moves are needed, regardless of strategy.

**Proof by strong induction.** Let $P(n)$ be the statement that any assembly of $n$ pieces takes exactly $n-1$ moves.

*Basis step ($n = 1$).* No move is needed.

*Inductive step.* Assume $P(j)$ for all $1 \le j \le k$ and consider a puzzle with $k+1$ pieces. The first move either joins two pieces into a block or adds a piece to a block, and in either case the board becomes a puzzle with exactly $k$ blocks (the moved block counts as one piece). By the inductive hypothesis, assembling these $k$ blocks into one takes exactly $k-1$ further moves. The total is
$$1 + (k-1) = k = (k+1) - 1.$$

**Conclusion.** By strong induction, exactly $n-1$ moves are required for every $n$.
