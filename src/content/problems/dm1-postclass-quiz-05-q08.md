---
id: dm1-postclass-quiz-05-q08
course: dm1
academic_year: 2026/2027
term: Odd
assessment_type: quiz
assessment_title: Post-Class Quiz 05 – Soal B (Discrete Mathematics 1)
paper_slug: dm1-postclass-quiz-05-b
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
- md_01/quizzes/md1_26_27_1_postclass_quiz_05_contoh_solusi.pdf (p. 6)
rubric_files:
- md_01/quizzes/md1_26_27_1_postclass_quiz_05_contoh_solusi.pdf (p. 6)
has_diagram: false
has_illegible: false
audit_notes:
- 'Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive.'
- Academic year and term inferred from the printed date (30 Oktober 2026) and the archive filename.
duplicate_of: null
also_appeared_in:
- dm1-postclass-quiz-05-q04
---

## Problem

4. [20 poin] Dengan menggunakan rumus summation, untuk $|x| < 1$ berlaku $\sum_{k=1}^{\infty} kx^{k-1} = \frac{1}{(1-x)^2}$, hitunglah nilai dari:

$$\sum_{k=1}^{\infty} 3k\left(\frac{2}{5}\right)^{k+1}$$

## Hint

Factor out the constant and rewrite $\left(\frac{2}{5}\right)^{k+1}$ as $\left(\frac{2}{5}\right)^{k-1}\cdot\left(\frac{2}{5}\right)^2$ to match the given formula with $x = \frac{2}{5}$.

## Solution

$$
\begin{gathered}
\sum_{k=1}^{\infty} 3k\left(\frac{2}{5}\right)^{k+1}
= 3\sum_{k=1}^{\infty} k\left(\frac{2}{5}\right)^{k+1}
= 3\sum_{k=1}^{\infty} k\left(\frac{2}{5}\right)^{k-1+2}
= 3\left(\frac{2}{5}\right)^2 \sum_{k=1}^{\infty} k\left(\frac{2}{5}\right)^{k-1} \\
= \frac{12}{25} \cdot \frac{1}{\left(1-\frac{2}{5}\right)^2}
= \frac{12}{25} \cdot \frac{1}{\left(\frac{3}{5}\right)^2}
= \frac{12}{25} \cdot \frac{25}{9}
= \boxed{\frac{4}{3}}
\end{gathered}
$$

## Rubric Notes

Point weight printed in the source: 20 points. No per-step partial-credit scheme is printed.

Official solution outline (verbatim structure): $= 3\sum k\left(\frac{2}{5}\right)^{k+1} = 3\sum k\left(\frac{2}{5}\right)^{k-1+2} = 3\sum k\left(\frac{2}{5}\right)^{k-1}\cdot\left(\frac{2}{5}\right)^2 = 3\cdot\frac{4}{25}\sum k\left(\frac{2}{5}\right)^{k-1} = 3\cdot\frac{4}{25}\cdot\frac{1}{\left(1-\frac{2}{5}\right)^2} = \frac{4}{3}$.

SymPy cross-check: $\sum_{k=1}^{\infty} 3k\left(\frac{2}{5}\right)^{k+1} = \frac{4}{3}$. The official final answer is correct.
