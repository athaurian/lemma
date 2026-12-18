---
id: calc1-notes-varberg-calculus-c0329-q116
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve
paper_slug: calc1-notes-varberg-calculus-c0329
question_number: 23
question_label: 6.4 Exercise 23
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0329-q116.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 353)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0329-q117
also_appeared_in:
- calc1-notes-varberg-calculus-c0329-q117
---

## Problem

Find the length of each curve.

(a) $y = \int_1^x \sqrt{u^3 - 1}\,du$, $1 \le x \le 2$

(b) $x = t - \sin t$, $y = 1 - \cos t$, $0 \le t \le 4\pi$

## Hint

(a) $y' = \sqrt{x^3 - 1}$, so $1 + (y')^2 = x^3$. (b) Use the cycloid computation with $a = 1$ for two arches.

## Solution

(a) By the Fundamental Theorem, $y' = \sqrt{x^3 - 1}$, so $1 + (y')^2 = 1 + x^3 - 1 = x^3$ and
$$L = \int_1^2 x^{3/2}\,dx = \left[\frac25 x^{5/2}\right]_1^2 = \frac25\left(4\sqrt2 - 1\right) = \boxed{\frac{8\sqrt2 - 2}{5}} \approx 1.863.$$

(b) This is the cycloid with $a = 1$. As in Problem 21, the speed is $2\sin(t/2)$, and over $0 \le t \le 4\pi$ (two arches)
$$L = \int_0^{4\pi} 2\sin\frac t2\,dt = \left[-4\cos\frac t2\right]_0^{4\pi} = 8 + 8 = \boxed{16}.$$
