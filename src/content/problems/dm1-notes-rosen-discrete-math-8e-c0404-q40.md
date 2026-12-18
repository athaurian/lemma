---
id: dm1-notes-rosen-discrete-math-8e-c0404-q40
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 40
question_label: '5.4 #22'
points: null
language: en
topics:
- mathematical-induction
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
- dm1-notes-rosen-discrete-math-8e-c0404-q39
references:
  - kind: problem
    label: Exercise 10
    id: dm1-notes-rosen-discrete-math-8e-c0404-q28

---

## Problem

22. Prove that the recursive algorithm that you found in Exercise 10 is correct.

## Hint

Induct on the length $n$ of the list, using $\max(a_1, \dots, a_n) = \max(\max(a_1, \dots, a_{n-1}), a_n)$.

## Solution

The algorithm from Exercise 10 is

```
procedure maximum(a1, ..., an: integers, n >= 1)
    if n = 1 then return a1
    else return max(maximum(a1, ..., a_{n-1}), an)
```

Prove by induction on $n$ that `maximum(a1, ..., an)` returns the maximum of the list.

**Basis step.** $n = 1$: the only element $a_1$ is the maximum.

**Inductive step.** Assume the algorithm returns $\max(a_1, \dots, a_k)$ for lists of length $k$. For a list of length $k+1$ it returns
$$\max\big(\text{maximum}(a_1, \dots, a_k), a_{k+1}\big) = \max\big(\max(a_1, \dots, a_k), a_{k+1}\big) = \max(a_1, \dots, a_{k+1})$$
by the inductive hypothesis, since the maximum of a set is the larger of the maximum of a subset and the remaining element.

By mathematical induction the algorithm is correct for every list length $n \ge 1$.
