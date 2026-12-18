---
id: dm1-notes-rosen-discrete-math-8e-c0404-q19
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 19
question_label: '5.4 #1'
points: null
language: en
topics:
- strong-induction
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0404-q19.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 414)
rubric_files: []
has_diagram: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0404-q20
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q20
---

## Problem

1. Trace Algorithm 1 when it is given $n = 5$ as input. That is, show all steps used by Algorithm 1 to find $5!$, as is done in Example 1 to find $4!$.

## Hint

Unwind the recursive calls down to the basis case $0! = 1$, then substitute the values back up.

## Solution

Algorithm 1 computes $n!$ by $\text{factorial}(n) = n \cdot \text{factorial}(n-1)$ for $n \ge 1$, with $\text{factorial}(0) = 1$.

Downward (unwinding):

- $5! = 5 \cdot 4!$
- $4! = 4 \cdot 3!$
- $3! = 3 \cdot 2!$
- $2! = 2 \cdot 1!$
- $1! = 1 \cdot 0!$
- $0! = 1$

Backward (substituting):

- $1! = 1 \cdot 1 = 1$
- $2! = 2 \cdot 1 = 2$
- $3! = 3 \cdot 2 = 6$
- $4! = 4 \cdot 6 = 24$
- $5! = 5 \cdot 24 = \boxed{120}$
