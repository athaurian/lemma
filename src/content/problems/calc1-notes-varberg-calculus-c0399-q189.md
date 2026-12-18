---
id: calc1-notes-varberg-calculus-c0399-q189
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.8'
paper_slug: calc1-notes-varberg-calculus-c0399-7-8
question_number: 22
question_label: '22'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q189.py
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
- calc1-notes-varberg-calculus-c0399-q191
- calc1-notes-varberg-calculus-c0399-q190
references:
  - kind: problem
    label: Problem 11
    id: calc1-notes-varberg-calculus-c0399-q178

---

## Problem

Use the Improved Euler Method with $h=0.2$ on $y^{\prime} = 2y$, $y(0) = 3$, $[0,1]$ and compare with the Euler result of Problem 11.

## Hint

$k_1 = 2y$, $\tilde y = y+0.2k_1$, $k_2 = 2\tilde y$, $y\leftarrow y+0.1(k_1+k_2)$.

## Solution

Improved Euler gives

$$
\begin{array}{c|cccccc}
x & 0 & 0.2 & 0.4 & 0.6 & 0.8 & 1.0\\ \hline
y & 3 & 4.44 & 6.5712 & 9.725376 & 14.393556 & \boxed{21.302464}
\end{array}
$$

which is larger than the Euler values of Problem 11 (16.13 at $x=1$) and closer to the exact $3e^2\approx 22.17$.
