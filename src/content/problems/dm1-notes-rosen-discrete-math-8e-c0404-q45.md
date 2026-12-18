---
id: dm1-notes-rosen-discrete-math-8e-c0404-q45
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 45
question_label: '5.4 #27 (∗)'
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
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q43
references:
  - kind: problem
    label: Exercise 26
    id: dm1-notes-rosen-discrete-math-8e-c0404-q44

---

## Problem

∗27. How does the number of multiplications used by the algorithm in Exercise 26 compare to the number of multiplications used by Algorithm 2 to evaluate $a^n$?

## Hint

Count the multiplications per halving of the exponent, and compare with one multiplication per unit of the exponent in Algorithm 2.

## Solution

The algorithm of Exercise 26 halves the exponent at each call and uses at most two multiplications per call (one squaring, plus one multiplication by $a$ when the exponent is odd). Since $n$ is halved at most $\lfloor \log_2 n \rfloor + 1$ times, it uses $O(\log n)$ multiplications.

Algorithm 2 evaluates $a^n$ with $n$ multiplications, one per unit of the exponent.

So Exercise 26's algorithm uses $O(\log n)$ multiplications versus $n$, which is far fewer for large $n$.
