---
id: calc1-notes-varberg-calculus-c0399-q179
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.8'
paper_slug: calc1-notes-varberg-calculus-c0399-7-8
question_number: 12
question_label: '12'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q179.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 424)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0399-q183
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q183
- calc1-notes-varberg-calculus-c0399-q182
- calc1-notes-varberg-calculus-c0399-q181
- calc1-notes-varberg-calculus-c0399-q180
- calc1-notes-varberg-calculus-c0399-q178
---

## Problem

$y^{\prime} = -y$, $y(0) = 2$, $[0,1]$; use Euler's Method with $h=0.2$.

## Hint

$y_{n+1} = y_n - 0.2y_n = 0.8y_n$.

## Solution

Euler step: $y_{n+1} = 0.8y_n$:

$$
\begin{array}{c|cccccc}
x & 0 & 0.2 & 0.4 & 0.6 & 0.8 & 1.0\\ \hline
y & 2 & 1.6 & 1.28 & 1.024 & 0.8192 & \boxed{0.65536}
\end{array}
$$
