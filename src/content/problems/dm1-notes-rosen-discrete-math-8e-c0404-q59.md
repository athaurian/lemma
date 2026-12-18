---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q59"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 59
question_label: "5.4 #41 (∗)"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)"
rubric_files: []
has_diagram: false
---

## Problem

∗41. Give a recursive algorithm for tiling a $2^n \times 2^n$ checkerboard with one square missing using right triominoes.

## Hint

Split the board into four $2^{n-1} \times 2^{n-1}$ quadrants and cover the center with one triomino so that each quadrant has exactly one missing square.

## Solution

A right triomino covers three squares in an L shape.

```
procedure tile(n: positive integer, B: 2^n x 2^n board with one missing square)
    if n = 1 then
        place one triomino on the three squares of B that are not missing
    else
        split B into four 2^{n-1} x 2^{n-1} quadrants
        place one triomino at the center of B so that it covers one corner square
            of each of the three quadrants that do not contain the missing square
        for each quadrant Q do
            tile(n - 1, Q)
```

Correctness: for $n = 1$ the board has $4$ squares, one missing, so the remaining three squares form exactly one right triomino. For $n > 1$, the central triomino turns each of the four quadrants into a $2^{n-1} \times 2^{n-1}$ board with exactly one missing square (the original hole in one quadrant, the triomino's square in the other three), so by induction each recursive call tiles its quadrant. The triominoes never overlap because they lie in distinct quadrants apart from the central one, which is placed in empty squares. The recursion terminates because $n$ decreases.
