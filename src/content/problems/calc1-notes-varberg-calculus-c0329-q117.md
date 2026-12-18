---
id: calc1-notes-varberg-calculus-c0329-q117
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve
paper_slug: calc1-notes-varberg-calculus-c0329
question_number: 24
question_label: 6.4 Exercise 24
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0329-q117.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 353)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0329-q116
---

## Problem

Find the length of each curve.

(a) $y = \int_{\pi/6}^x \sqrt{64\sin^2 u\cos^4 u - 1}\,du$, $\frac{\pi}{6} \le x \le \frac{\pi}{3}$

(b) $x = a\cos t + at\sin t$, $y = a\sin t - at\cos t$, $-1 \le t \le 1$

## Hint

(a) $1 + (y')^2 = 64\sin^2 x\cos^4 x$, whose root is $8\sin x\cos^2 x$. (b) A cancellation leaves $dx/dt = at\cos t$, $dy/dt = at\sin t$.

## Solution

(a) $y' = \sqrt{64\sin^2 x\cos^4 x - 1}$, so $1 + (y')^2 = 64\sin^2 x\cos^4 x$ and the speed is $8\sin x\cos^2 x$ (positive on the interval). Then
$$
L = \int_{\pi/6}^{\pi/3} 8\sin x\cos^2 x\,dx
= \left[-\frac83\cos^3 x\right]_{\pi/6}^{\pi/3}
= \frac83\left(\frac{3\sqrt3}{8} - \frac18\right) = \boxed{\frac{3\sqrt3 - 1}{3}} \approx 1.399.
$$

(b) $x' = -a\sin t + a\sin t + at\cos t = at\cos t$ and $y' = a\cos t - a\cos t + at\sin t = at\sin t$, so the speed is $a|t|$ and
$$
L = \int_{-1}^{1} a|t|\,dt = 2\int_0^1 at\,dt = \boxed{a}.
$$
