---
id: calc1-notes-varberg-calculus-c0399-q191
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.8'
paper_slug: calc1-notes-varberg-calculus-c0399-7-8
question_number: 24
question_label: '24'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q191.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 424)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0399-q194
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q194
- calc1-notes-varberg-calculus-c0399-q193
- calc1-notes-varberg-calculus-c0399-q192
- calc1-notes-varberg-calculus-c0399-q190
- calc1-notes-varberg-calculus-c0399-q189
references:
  - kind: problem
    label: Problem 13
    id: calc1-notes-varberg-calculus-c0399-q180

---

## Problem

Use the Improved Euler Method with $h=0.2$ on $y^{\prime} = x$, $y(0) = 0$, $[0,1]$ and compare with the Euler result of Problem 13.

## Hint

$k_1 = x$, $k_2 = x+0.2$.

## Solution

Improved Euler gives

$$
\begin{array}{c|cccccc}
x & 0 & 0.2 & 0.4 & 0.6 & 0.8 & 1.0\\ \hline
y & 0 & 0.02 & 0.08 & 0.18 & 0.32 & 0.5
\end{array}
$$

which is exact ($y = x^2/2$), while the Euler result of Problem 13 was 0.4 at $x=1$.
