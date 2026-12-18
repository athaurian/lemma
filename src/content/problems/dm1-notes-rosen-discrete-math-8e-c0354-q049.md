---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q049"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 49
question_label: "49"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 352)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

What is wrong with this "proof" that all horses are the same color?

Let $P(n)$ be the proposition that all the horses in a set of $n$ horses are the same color.

**Basis Step:** Clearly, $P(1)$ is true.

**Inductive Step:** Assume that $P(k)$ is true, so that all the horses in any set of $k$ horses are the same color. Consider any $k+1$ horses; number these as horses $1, 2, 3, \ldots, k, k+1$. Now the first $k$ of these horses all must have the same color, and the last $k$ of these must also have the same color. Because the set of the first $k$ horses and the set of the last $k$ horses overlap, all $k+1$ must be the same color. This shows that $P(k+1)$ is true and finishes the proof by induction.

## Hint

Check the overlap claim for the smallest $k$ where the inductive step is used, $k = 1$.

## Solution

The error is in the inductive step for $k = 1$. The set of the first $k = 1$ horses is $\{1\}$ and the set of the last $k = 1$ horses is $\{2\}$; these sets do not overlap. The argument that "the set of the first $k$ horses and the set of the last $k$ horses overlap" requires $k \ge 2$. Hence $P(1)$ does not imply $P(2)$, and the induction never gets started beyond one horse. (Indeed, $P(2)$ is false.)
