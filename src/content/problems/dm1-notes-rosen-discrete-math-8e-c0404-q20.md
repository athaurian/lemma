---
id: dm1-notes-rosen-discrete-math-8e-c0404-q20
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 20
question_label: '5.4 #2'
points: null
language: en
topics:
- strong-induction
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0404-q20.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 414)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q19
references:
  - kind: example
    label: Example 1
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 405
    excerpt: 'EXAMPLE 1 Extra Examples An algorithm is called recursive if it solves a problem by reducing it to an instance of the same problem with smaller input. We will describe a variety of diﬀerent recursive algorithms in this section. Give a recursive algorithm for computing n!, where n is a nonnegative integer. Solution: We can build a recursive algorithm that ﬁnds n!, where n is a nonnegative integer, based on the recursive deﬁnition of n!, which speciﬁes that n! = n ⋅ (n − 1)! when n is a positive integer, and that 0! = 1.'

---

## Problem

2. Trace Algorithm 1 when it is given $n = 6$ as input. That is, show all steps used by Algorithm 1 to find $6!$, as is done in Example 1 to find $4!$.

## Hint

This is the same unwinding as for $5!$, with one more level at the top.

## Solution

Algorithm 1 computes $n!$ by $\text{factorial}(n) = n \cdot \text{factorial}(n-1)$ for $n \ge 1$, with $\text{factorial}(0) = 1$.

Downward (unwinding):

- $6! = 6 \cdot 5!$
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
- $5! = 5 \cdot 24 = 120$
- $6! = 6 \cdot 120 = \boxed{720}$
