---
id: dm1-notes-rosen-discrete-math-8e-c0354-q024
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises
paper_slug: dm1-rosen-8e-c0354-s51
question_number: 24
question_label: '24'
points: null
language: en
topics:
- mathematical-induction
- functions-and-sequences
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 351)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0354-q017
- dm1-notes-rosen-discrete-math-8e-c0354-q013
- dm1-notes-rosen-discrete-math-8e-c0354-q006
---

## Problem

Prove that $\dfrac{1}{2n} \le \dfrac{1 \cdot 3 \cdot 5 \cdots (2n-1)}{2 \cdot 4 \cdots 2n}$ whenever $n$ is a positive integer.

## Hint

Basis $n = 1$. In the inductive step multiply by $\frac{2k+1}{2k+2}$ and show $\frac{2k+1}{2k(2k+2)} \ge \frac{1}{2k+2}$.

## Solution

Let $P(n)$ be the inequality for a positive integer $n$, and write the product as $\prod_{j=1}^{n} \frac{2j-1}{2j}$.

**Basis step ($n = 1$).** $\frac{1}{2} \le \frac{1}{2}$.

**Inductive step.** Assume $P(k)$: $\frac{1}{2k} \le \prod_{j=1}^{k} \frac{2j-1}{2j}$. Then
$$\prod_{j=1}^{k+1} \frac{2j-1}{2j} = \left(\prod_{j=1}^{k} \frac{2j-1}{2j}\right) \cdot \frac{2k+1}{2k+2} \ge \frac{1}{2k} \cdot \frac{2k+1}{2k+2} = \frac{2k+1}{2k(2k+2)}.$$
Since $2k+1 \ge 2k$, this is at least $\frac{2k}{2k(2k+2)} = \frac{1}{2(k+1)}$, which is $P(k+1)$.

**Conclusion.** By mathematical induction, $P(n)$ holds for every positive integer $n$.
