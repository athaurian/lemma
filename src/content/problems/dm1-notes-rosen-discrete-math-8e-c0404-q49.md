---
id: dm1-notes-rosen-discrete-math-8e-c0404-q49
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 49
question_label: '5.4 #31'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)
rubric_files: []
has_diagram: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0404-q52
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q52
references:
  - kind: problem
    label: Exercise 29
    id: dm1-notes-rosen-discrete-math-8e-c0404-q47

---

## Problem

31. Is the recursive or the iterative algorithm for finding the sequence in Exercise 29 more efficient?

## Hint

Compare how many terms each algorithm computes to get $a_n$.

## Solution

The iterative algorithm is more efficient.

The recursive algorithm recomputes the same terms many times: $a_n$ calls $a_{n-1}$ and $a_{n-2}$, and $a_{n-1}$ itself calls $a_{n-2}$ again. The number of calls satisfies $C(n) = C(n-1) + C(n-2) + 1$, which grows exponentially (at the rate of the Fibonacci numbers), even though the sequence values themselves are computed with one multiplication per term.

The iterative algorithm computes each term exactly once, using $n-1$ multiplications and $O(1)$ extra space.
