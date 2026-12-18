---
id: dm1-notes-rosen-discrete-math-8e-c0404-q23
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 23
question_label: '5.4 #5'
points: null
language: en
topics:
- strong-induction
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0404-q23.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 414)
rubric_files: []
has_diagram: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0404-q24
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q24
---

## Problem

5. Trace Algorithm 4 when it is given $m = 5$, $n = 11$, and $b = 3$ as input. That is, show all the steps Algorithm 4 uses to find $3^{11} \bmod 5$.

## Hint

Algorithm 4 squares on even exponents and squares then multiplies by $b$ on odd exponents. Work from the innermost call $n = 0$ outward.

## Solution

Algorithm 4 computes $b^n \bmod m$ by

- if $n = 0$: return $1$
- if $n$ is even: return $\text{mpower}(b, n/2, m)^2 \bmod m$
- if $n$ is odd: return $(\text{mpower}(b, \lfloor n/2 \rfloor, m)^2 \bmod m \cdot b \bmod m) \bmod m$

The calls unwind as

- $\text{mpower}(3,0,5) = 1$
- $\text{mpower}(3,1,5) = (1^2 \bmod 5 \cdot 3 \bmod 5) \bmod 5 = 3$
- $\text{mpower}(3,2,5) = 3^2 \bmod 5 = 4$
- $\text{mpower}(3,5,5) = (4^2 \bmod 5 \cdot 3 \bmod 5) \bmod 5 = (1 \cdot 3) \bmod 5 = 3$
- $\text{mpower}(3,11,5) = (3^2 \bmod 5 \cdot 3 \bmod 5) \bmod 5 = (4 \cdot 3) \bmod 5 = 2$

Hence $3^{11} \bmod 5 = \boxed{2}$. (Check: $3^{11} = 177147 = 5 \cdot 35429 + 2$.)
