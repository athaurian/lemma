---
id: dm1-notes-rosen-discrete-math-8e-c0404-q22
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 22
question_label: '5.4 #4'
points: null
language: en
topics:
- strong-induction
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0404-q22.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 414)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q21
---

## Problem

4. Trace Algorithm 3 when it finds $\gcd(12,17)$. That is, show all the steps used by Algorithm 3 to find $\gcd(12,17)$.

## Hint

Apply the reduction $\gcd(a,b) = \gcd(b \bmod a, a)$ repeatedly until $a = 0$.

## Solution

Algorithm 3 is

$$\text{gcd}(a,b): \quad \text{if } a = 0 \text{ then return } b \text{ else return } \text{gcd}(b \bmod a, a).$$

The trace is

- $\gcd(12,17) = \gcd(17 \bmod 12, 12) = \gcd(5,12)$
- $\gcd(5,12) = \gcd(12 \bmod 5, 5) = \gcd(2,5)$
- $\gcd(2,5) = \gcd(5 \bmod 2, 2) = \gcd(1,2)$
- $\gcd(1,2) = \gcd(2 \bmod 1, 1) = \gcd(0,1)$
- $\gcd(0,1)$: the first argument is $0$, so return $1$

Hence $\gcd(12,17) = \boxed{1}$.
