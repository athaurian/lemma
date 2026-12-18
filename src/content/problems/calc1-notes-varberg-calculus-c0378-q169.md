---
id: "calc1-notes-varberg-calculus-c0378-q169"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.3"
paper_slug: "calc1-notes-varberg-calculus-c0378-7-3"
question_number: 34
question_label: "34"
points: null
language: "en"
topics:
  - "integration-techniques"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)"
rubric_files: []
has_diagram: false
references:
  - kind: problem
    label: Problem 46
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 395
  - kind: section
    label: Section 1.8
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 56
    excerpt: 1.8 The Trigonometric Functions hyp opp θ adj opp sin θ = hyp opp tan θ = adj adj cos θ = hyp Figure 1 y C P(x, y) y t x C 35. In the equally tempered scale to which keyed instruments have been tuned since the days of J.S. Bach (1685–1750), the frequencies of successive notes C, C#, D, D#, E, F, F#, G, G#, A, A#, B, C form a geometric sequence (progression), with C having twice the frequency of C (C# is read C sharp and C indicates one octave above C). What is the ratio r between the frequencies of successive notes? If the frequency of A is 440, find the frequency of C.

---

## Problem

Show that $\lim_{n\to\infty}\cos\frac{x}{2}\cos\frac{x}{4}\cdots\cos\frac{x}{2^n} = \frac{\sin x}{x}$ by completing the following steps. (a) $\cos\frac{x}{2}\cos\frac{x}{4}\cdots\cos\frac{x}{2^n} = \frac{1}{2^{n-1}}\left[\cos\frac{x}{2^n} + \cos\frac{3x}{2^n} + \cdots + \cos\frac{(2^n-1)x}{2^n}\right]$ (see Problem 46 of Section 1.8). (b) Recognize a Riemann sum leading to a definite integral. (c) Evaluate the definite integral.

## Hint

Use $2\cos A\cos B = \cos(A+B)+\cos(A-B)$ for (a), then view the sum as midpoint Riemann sum of $\int_0^x \cos t\,dt$.

## Solution

(a) Induct on $n$, using $2\cos\frac{x}{2^k}\cos\frac{x}{2^{k+1}} = \cos\frac{x}{2^{k+1}} + \cos\frac{3x}{2^{k+1}}$. (b) The points $t_j = \frac{(2j+1)x}{2^n}$ are the midpoints of $2^{n-1}$ equal subintervals of $[0,x]$ of width $\Delta = \frac{x}{2^{n-1}}$, so the bracket is $\frac{x}{\Delta}\cdot\frac{1}{x}\sum_j\cos(t_j)\Delta$, a Riemann sum for $\frac{1}{x}\int_0^x\cos t\,dt$. (c) $\frac{1}{x}\int_0^x\cos t\,dt = \boxed{\frac{\sin x}{x}}$.
