---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q055"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 55
question_label: "55"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 353)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A knight on a chessboard can move one space horizontally (in either direction) and two spaces vertically (in either direction) or two spaces horizontally (in either direction) and one space vertically (in either direction). Suppose that we have an infinite chessboard, made up of all squares $(m, n)$, where $m$ and $n$ are nonnegative integers that denote the row number and the column number of the square, respectively. Use mathematical induction to show that a knight starting at $(0, 0)$ can visit every square using a finite sequence of moves. [Hint: Use induction on the variable $s = m + n$.]

## Hint

Strong induction on $s = m+n$. For $s \ge 3$ every square $(m,n)$ has a knight-move predecessor with sum $s-1$: if $m \ge 2$ use $(m-2, n+1)$, if $m = 1$ use $(2, n-2)$, if $m = 0$ use $(2, n-1)$. Handle small $s$ explicitly.

## Solution

Prove by strong induction on $s$ the statement $Q(s)$: every square $(m,n)$ with $m+n \le s$ can be visited by a knight path starting at $(0,0)$.

**Basis step ($s = 2$).** The following path visits all six squares with $m+n \le 2$:
$$(0,0) \to (1,2) \to (3,1) \to (1,0) \to (0,2) \to (2,1) \to (4,0) \to (3,2) \to (1,1) \to (2,0) \to (0,1).$$
Each consecutive pair differs by a knight move, and the squares with $m+n \le 2$ are $(0,0), (1,0), (2,0), (0,1), (1,1), (0,2)$, all on the path.

**Inductive step.** Assume $Q(k)$ for some $k \ge 2$ and let $(m,n)$ have $m+n = k+1$, so $k+1 \ge 3$. Then:
- if $m \ge 2$, the square $(m-2, n+1)$ has sum $k$ and a knight reaches $(m,n)$ from it by moving two rows down and one column left.
- if $m = 1$, then $n \ge 2$ (since $m+n \ge 3$), the square $(2, n-2)$ has sum $k$, and $(2,n-2) \to (m,n)$ is a knight move.
- if $m = 0$, then $n \ge 3$, the square $(2, n-1)$ has sum $k$, and $(2,n-1) \to (0,n)$ is a knight move.

In each case $(m,n)$ is one knight move from a square with sum $k$, which is visited by the inductive hypothesis. Together with $Q(k)$ this visits every square with sum $k+1$, proving $Q(k+1)$.

**Conclusion.** By strong induction, the knight visits every square of the board.
