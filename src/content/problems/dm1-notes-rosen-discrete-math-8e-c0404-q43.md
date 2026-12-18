---
id: dm1-notes-rosen-discrete-math-8e-c0404-q43
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 43
question_label: '5.4 #25'
points: null
language: en
topics:
- strong-induction
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)
rubric_files: []
has_diagram: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0404-q45
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q45
references:
  - kind: problem
    label: Exercise 24
    id: dm1-notes-rosen-discrete-math-8e-c0404-q42

---

## Problem

25. How does the number of multiplications used by the algorithm in Exercise 24 compare to the number of multiplications used by Algorithm 2 to evaluate $a^{2^n}$?

## Hint

Count one squaring per level for Exercise 24, and remember that Algorithm 2 performs one multiplication per unit of the exponent.

## Solution

The algorithm of Exercise 24 computes $a^{2^n}$ with one multiplication at the basis case and one squaring for each of the $n-1$ remaining levels, for $n$ multiplications in total.

Algorithm 2 computes $a^{2^n}$ by $2^n$ multiplications, one for each unit of the exponent.

So Exercise 24's algorithm uses $\boxed{n}$ multiplications versus $\boxed{2^n}$ for Algorithm 2, an exponential improvement.
