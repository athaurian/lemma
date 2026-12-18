---
id: dm1-notes-rosen-discrete-math-8e-c0404-q21
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 21
question_label: '5.4 #3'
points: null
language: en
topics:
- strong-induction
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0404-q21.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 414)
rubric_files: []
has_diagram: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0404-q22
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q22
---

## Problem

3. Trace Algorithm 3 when it finds $\gcd(8,13)$. That is, show all the steps used by Algorithm 3 to find $\gcd(8,13)$.

## Hint

Algorithm 3 replaces $\gcd(a,b)$ by $\gcd(b \bmod a, a)$ until the first argument is $0$, then returns the second argument.

## Solution

Algorithm 3 is

$$\text{gcd}(a,b): \quad \text{if } a = 0 \text{ then return } b \text{ else return } \text{gcd}(b \bmod a, a).$$

The trace is

- $\gcd(8,13) = \gcd(13 \bmod 8, 8) = \gcd(5,8)$
- $\gcd(5,8) = \gcd(8 \bmod 5, 5) = \gcd(3,5)$
- $\gcd(3,5) = \gcd(5 \bmod 3, 3) = \gcd(2,3)$
- $\gcd(2,3) = \gcd(3 \bmod 2, 2) = \gcd(1,2)$
- $\gcd(1,2) = \gcd(2 \bmod 1, 1) = \gcd(0,1)$
- $\gcd(0,1)$: the first argument is $0$, so return $1$

Hence $\gcd(8,13) = \boxed{1}$.
