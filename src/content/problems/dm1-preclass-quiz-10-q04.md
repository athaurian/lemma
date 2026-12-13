---
id: "dm1-preclass-quiz-10-q04"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 10 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-10"
question_number: 4
question_label: "4"
points: 25
language: "id"
topics:
  - "strong-induction"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "scele-archive/md_01/quizzes/preclass_quiz_10.md"
rubric_files:
  - "scele-archive/md_01/quizzes/preclass_quiz_10.md"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle drag-and-drop proof question (ddwtos) with a blank answer template. The statement is transcribed verbatim and the official completed answer is kept in Rubric Notes."
  - "The last computation line of the answer key nests square brackets. Rubric Notes keeps the outer fill groups and reproduces the inner brackets as grouping marks."
  - "The archived attempt scored 23.86/25.00 on this question. The exported 'Correct answer' is the official key and is independent of the attempt."
  - "Academic year and term inferred from the printed quiz dates (6 to 9 November 2026)."
---

## Problem

Soal

Diketahui $a_n$ adalah suatu barisan yang didefinisikan sebagai $a_0 = 1$, $a_1 = 2$, $a_2 = 4$, dan $a_n = a_{n-1} + a_{n-2} + a_{n-3}$ untuk $n \ge 3$. Buktikan dengan Strong Induction bahwa $a_n \le 2^n$ untuk setiap bilangan bulat non-negatif $n$.

Keterangan Simbol:

a_(n+1) = $a_{n+1}$

a^b = $a^b$

## Hint

Use strong induction with the three base cases $P(0)$, $P(1)$, $P(2)$. In the step, apply the recurrence and bound each term $a_k, a_{k-1}, a_{k-2}$ by $2^k, 2^{k-1}, 2^{k-2}$, then factor out $2^{k+1}$.

## Solution

Let $P(n)$ be the statement $a_n \le 2^n$ for a non-negative integer $n$. We prove $P(n)$ for every $n \ge 0$ by strong induction.

**Base cases.** $P(0)$ is $a_0 = 1 \le 2^0$. $P(1)$ is $a_1 = 2 \le 2^1$. $P(2)$ is $a_2 = 4 \le 2^2$.

**Inductive step.** Let $k \ge 2$ and assume $P(j)$, that is $a_j \le 2^j$, for every $j$ with $0 \le j \le k$. By the recurrence,
$$a_{k+1} = a_k + a_{k-1} + a_{k-2} \le 2^k + 2^{k-1} + 2^{k-2} = 2^{k+1}\left(\frac{1}{2} + \frac{1}{4} + \frac{1}{8}\right) = \frac{7}{8} \cdot 2^{k+1} \le 2^{k+1}.$$
This establishes $P(k+1)$. By strong induction, $a_n \le 2^n$ for every non-negative integer $n$.

## Rubric Notes

Point weight printed in the source: 25 points (Marks: 25.00 out of 25.00).

Official completed answer (verbatim from the quiz answer key, math in KaTeX):

> Definisikan [$P(n)$] : $a_n \le 2^n$; untuk setiap bilangan bulat non-negatif $n$
>
> [Basis Step]
>
> Kita akan membuktikan kebenaran pernyataan [$P(0), P(1), P(2)$]
>
> [$P(0): a_0 = 1 \le 2^0$]
>
> [$P(1): a_1 = 2 \le 2^1$]
>
> [$P(2): a_2 = 4 \le 2^2$]
>
> Dapat dilihat bahwa nilai yang didapatkan sama dengan yang diketahui pada soal, sehingga terbukti bahwa [$P(0), P(1)$ dan $P(2)$ benar]
>
> [Inductive Step]
>
> Pada tahap ini kita buktikan [[$P(0) \land P(1) \land \cdots \land P(k)$] $\implies P(k+1)$] berlaku untuk [$k \ge 2$]
>
> Asumsikan bahwa hipotesis induksi yaitu [$P(j): a_j \le 2^j$] benar untuk [$0 \le j \le k$ dan $k \ge 2$]
>
> Kemudian, perlu diselidiki apakah [$P(k+1): a_{k+1} \le 2^{k+1}$] juga berlaku.
>
> Berdasarkan rekurensi dan hipotesis induksi, diketahui:
>
> $a_{k+1} =$ [$a_k + a_{k-1} + a_{k-2}$]
>
> [$\le 2^k + 2^{k-1} + 2^{k-2}$]
>
> [$= 2^{k+1}[2^{-1} + 2^{-2} + 2^{-3}]$] $=$ [$2^{k+1}[(1/2) + (1/4) + (1/8)]$] $=$ [$2^{k+1}[7/8]$]
>
> [$\le 2^{k+1}$]
>
> Maka terbukti bahwa [[$P(0) \land P(1) \land \cdots \land P(k)$] $\implies P(k+1)$] berlaku untuk [$k \ge 2$]
>
> Kesimpulannya: [$P(n)$] benar untuk bilangan non-negatif $n$ atau terbukti berlaku $a_n \le 2^n$ untuk setiap bilangan bulat non-negatif $n$
