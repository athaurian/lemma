---
id: calc1-notes-varberg-calculus-c0399-q194
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.8'
paper_slug: calc1-notes-varberg-calculus-c0399-7-8
question_number: 27
question_label: '27'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q194.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 424)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q193
- calc1-notes-varberg-calculus-c0399-q192
- calc1-notes-varberg-calculus-c0399-q191
- calc1-notes-varberg-calculus-c0399-q190
- calc1-notes-varberg-calculus-c0399-q189
references:
  - kind: problem
    label: Problem 16
    id: calc1-notes-varberg-calculus-c0399-q183

---

## Problem

Use the Improved Euler Method with $h=0.2$ on $y^{\prime} = -2xy$, $y(1) = 2$, $[1,2]$ and compare with the Euler result of Problem 16.

## Hint

$k_1 = -2xy$, $\tilde y = y+0.2k_1$, $k_2 = -2(x+0.2)\tilde y$.

## Solution

Improved Euler gives

$$
\begin{array}{c|cccccc}
x & 1 & 1.2 & 1.4 & 1.6 & 1.8 & 2.0\\ \hline
y & 2 & 1.312 & 0.806093 & 0.466889 & 0.256976 & 0.135683
\end{array}
$$

which is larger than the Euler values of Problem 16 (0.0277 at $x=2$) and closer to the exact $2e^{1-x^2} = 2e^{-3}\approx 0.0996$.
