---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q117"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 32
question_label: "32"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 2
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

Find the flaw with the following "proof" that every postage of three cents or more can be formed using just 3-cent and 4-cent stamps.

**Basis Step:** We can form postage of three cents with a single 3-cent stamp and we can form postage of four cents using a single 4-cent stamp.

**Inductive Step:** Assume that we can form postage of $j$ cents for all nonnegative integers $j$ with $j \le k$ using just 3-cent and 4-cent stamps. We can then form postage of $k+1$ cents by replacing one 3-cent stamp with a 4-cent stamp or by replacing two 4-cent stamps by three 3-cent stamps.

## Hint

Check $k = 4$: postage of 5 cents cannot be formed at all, and the representation of 4 cents has neither a 3-cent stamp nor two 4-cent stamps.

## Solution

The statement is false: $5$ cents cannot be formed from 3-cent and 4-cent stamps. The flaw appears in the step from $k = 4$ to $k+1 = 5$: the only representation of $4$ is a single 4-cent stamp, so there is no 3-cent stamp to replace, and there are not two 4-cent stamps to replace by three 3-cent stamps. The argument silently assumes the representation of $k$ contains the stamps it wants to replace.
