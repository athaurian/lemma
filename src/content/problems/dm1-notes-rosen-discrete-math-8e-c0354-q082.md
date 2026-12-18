---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q082"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 82
question_label: "82*"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "counting-rules"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0354-q082.py"
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 354)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that an $n \times n$ checkerboard with one square removed can be completely covered using right triominoes if $n > 5$, $n$ is odd, and $3 \nmid n$.

## Hint

Induct with step $n \to n+6$: a $6$-wide frame around an $n \times n$ board splits into $6 \times m$ strips, and $6 \times m$ is tileable for $m \ge 2$ using $6 \times 2$ and $6 \times 3$ blocks. The base cases $n = 7$ and $n = 11$ are checked exhaustively by the verification script for every removed square.

## Solution

Let $n > 5$ be odd with $3 \nmid n$, so $n \equiv 1$ or $5 \pmod 6$, and let one square of the $n \times n$ board be removed.

**Base cases.** For $n = 7$ and $n = 11$ every one of the $n^2$ possible removed squares admits a tiling. These are finite checks, carried out exhaustively by the verification script (a backtracking search over $L$-tromino placements).

**Inductive step ($n \to n+6$).** Suppose the $n \times n$ board with any square removed is tileable. Put the deficient $n \times n$ board in the top-left corner of an $(n+6) \times (n+6)$ board. The remaining frame consists of a $6 \times (n+6)$ strip on the right and a $(n+6) \times 6$ strip along the bottom, overlapping in a $6 \times 6$ corner, or more simply of four strips: top $6 \times (n+6)$, bottom $6 \times (n+6)$, left $(n) \times 6$, right $(n) \times 6$.

Each $6 \times m$ strip with $m \ge 2$ is tileable by right triominoes: a $6 \times 2$ block splits into four $2 \times 3$ rectangles, each of which is two $L$-trominoes, and a $6 \times 3$ block splits into three $2 \times 3$ rectangles stacked, so any $6 \times m$ with $m = 2a + 3b$ is tiled by $6 \times 2$ and $6 \times 3$ blocks. Here $n+6 \ge 13$ and $n \ge 7$, so every strip has length at least $2$ and can be tiled. Hence the $(n+6) \times (n+6)$ board with one square removed is tileable.

**Conclusion.** Every odd $n > 5$ with $3 \nmid n$ is reached from $7$ or $11$ by steps of $6$, so the statement holds for all such $n$.
