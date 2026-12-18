---
id: calc1-notes-varberg-calculus-c0399-q183
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.8'
paper_slug: calc1-notes-varberg-calculus-c0399-7-8
question_number: 16
question_label: '16'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q183.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 424)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q182
- calc1-notes-varberg-calculus-c0399-q181
- calc1-notes-varberg-calculus-c0399-q180
- calc1-notes-varberg-calculus-c0399-q179
- calc1-notes-varberg-calculus-c0399-q178
---

## Problem

$y^{\prime} = -2xy$, $y(1) = 2$, $[1,2]$; use Euler's Method with $h=0.2$.

## Hint

$y_{n+1} = y_n - 0.4x_ny_n = y_n(1-0.4x_n)$.

## Solution

Euler step: $y_{n+1} = y_n(1-0.4x_n)$:

$$
\begin{array}{c|cccccc}
x & 1 & 1.2 & 1.4 & 1.6 & 1.8 & 2.0\\ \hline
y & 2 & 1.2 & 0.624 & 0.27456 & 0.098842 & 0.027676
\end{array}
$$
