---
id: dm1-postclass-quiz-05-q04
course: dm1
academic_year: 2026/2027
term: Odd
assessment_type: quiz
assessment_title: Post-Class Quiz 05 – Soal A (Discrete Mathematics 1)
paper_slug: dm1-postclass-quiz-05-a
question_number: 4
question_label: '4'
points: 20
language: id
topics:
- functions-and-sequences
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- md_01/quizzes/md1_26_27_1_postclass_quiz_05_contoh_solusi.pdf (p. 3)
rubric_files:
- md_01/quizzes/md1_26_27_1_postclass_quiz_05_contoh_solusi.pdf (p. 3)
has_diagram: false
has_illegible: false
audit_notes:
- 'Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive.'
- Academic year and term inferred from the printed date (30 Oktober 2026) and the archive filename.
duplicate_of: dm1-postclass-quiz-05-q08
also_appeared_in:
- dm1-postclass-quiz-05-q08
---

## Problem

4. [20 poin] Dengan menggunakan rumus summation, untuk $|x| < 1$ berlaku $\sum_{k=1}^{\infty} kx^{k-1} = \frac{1}{(1-x)^2}$, hitunglah nilai dari:

$$\sum_{k=1}^{\infty} 2k\left(\frac{1}{3}\right)^{k+1}$$

## Hint

Factor out the constant and rewrite $\left(\frac{1}{3}\right)^{k+1}$ as $\left(\frac{1}{3}\right)^{k-1}\cdot\left(\frac{1}{3}\right)^2$ to match the given formula with $x = \frac{1}{3}$.

## Solution

$$
\begin{gathered}
\sum_{k=1}^{\infty} 2k\left(\frac{1}{3}\right)^{k+1}
= 2\sum_{k=1}^{\infty} k\left(\frac{1}{3}\right)^{k+1}
= 2\sum_{k=1}^{\infty} k\left(\frac{1}{3}\right)^{k-1+2}
= 2\left(\frac{1}{3}\right)^2 \sum_{k=1}^{\infty} k\left(\frac{1}{3}\right)^{k-1} \\
= \frac{2}{9} \cdot \frac{1}{\left(1-\frac{1}{3}\right)^2}
= \frac{2}{9} \cdot \frac{1}{\left(\frac{2}{3}\right)^2}
= \frac{2}{9} \cdot \frac{9}{4}
= \boxed{\frac{1}{2}}
\end{gathered}
$$

## Rubric Notes

Point weight printed in the source: 20 points. No per-step partial-credit scheme is printed.

Official solution outline (verbatim structure): $= 2\sum k\left(\frac{1}{3}\right)^{k+1} = 2\sum k\left(\frac{1}{3}\right)^{k-1+2} = 2\sum k\left(\frac{1}{3}\right)^{k-1}\cdot\left(\frac{1}{3}\right)^2 = 2\cdot\frac{1}{9}\sum k\left(\frac{1}{3}\right)^{k-1} = 2\cdot\frac{1}{9}\cdot\frac{1}{\left(1-\frac{1}{3}\right)^2} = \frac{1}{2}$.

SymPy cross-check: $\sum_{k=1}^{\infty} 2k\left(\frac{1}{3}\right)^{k+1} = \frac{1}{2}$. The official final answer is correct.
