---
id: dm1-notes-rosen-discrete-math-8e-c0404-q24
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 24
question_label: '5.4 #6'
points: null
language: en
topics:
- strong-induction
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0404-q24.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 414)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q23
---

## Problem

6. Trace Algorithm 4 when it is given $m = 7$, $n = 10$, and $b = 2$ as input. That is, show all the steps Algorithm 4 uses to find $2^{10} \bmod 7$.

## Hint

Work from $n = 0$ upward along the chain $10 \to 5 \to 2 \to 1 \to 0$.

## Solution

Algorithm 4 computes $b^n \bmod m$ by

- if $n = 0$: return $1$
- if $n$ is even: return $\text{mpower}(b, n/2, m)^2 \bmod m$
- if $n$ is odd: return $(\text{mpower}(b, \lfloor n/2 \rfloor, m)^2 \bmod m \cdot b \bmod m) \bmod m$

The calls unwind as

- $\text{mpower}(2,0,7) = 1$
- $\text{mpower}(2,1,7) = (1^2 \bmod 7 \cdot 2 \bmod 7) \bmod 7 = 2$
- $\text{mpower}(2,2,7) = 2^2 \bmod 7 = 4$
- $\text{mpower}(2,5,7) = (4^2 \bmod 7 \cdot 2 \bmod 7) \bmod 7 = (2 \cdot 2) \bmod 7 = 4$
- $\text{mpower}(2,10,7) = 4^2 \bmod 7 = 2$

Hence $2^{10} \bmod 7 = \boxed{2}$. (Check: $2^{10} = 1024 = 7 \cdot 146 + 2$.)
