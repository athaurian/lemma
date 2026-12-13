---
id: "dm1-preclass-quiz-10-q02"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 10 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-10"
question_number: 2
question_label: "2"
points: 25
language: "id"
topics:
  - "strong-induction"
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
  - "The archived attempt scored 23.81/25.00 on this question. The exported 'Correct answer' is the official key and is independent of the attempt."
  - "Academic year and term inferred from the printed quiz dates (6 to 9 November 2026)."
---

## Problem

Soal

Buktikan bahwa dengan menggunakan uang Rp 2000,- dan Rp 5000,- saja, kita dapat membayar setiap pembelian barang dengan minimal harga Rp 7000,- (harga barang merupakan kelipatan Rp. 1000,-).

## Hint

Use strong induction on the amount $n$ in thousands. Because the step from $k$ to $k+1$ removes a Rp 2000 component, two base cases $P(7)$ and $P(8)$ are needed, and the inductive hypothesis must cover every value from 7 through $k$.

## Solution

Let $P(n)$ be the statement that $n = 2a + 5b$ for some non-negative integers $a$ and $b$, where $n$ is an amount in thousands of rupiah. We prove $P(n)$ for every $n \ge 7$ by strong induction.

**Base cases.** $P(7)$ holds since $7 = 2 \cdot 1 + 5 \cdot 1$, and $P(8)$ holds since $8 = 2 \cdot 4 + 5 \cdot 0$. Both amounts can be paid with Rp 2000 and Rp 5000 notes.

**Inductive step.** Let $k \ge 8$ and assume $P(j)$ holds for every $j$ with $7 \le j \le k$. Because $7 \le k-1 \le k$, the hypothesis gives $k-1 = 2a + 5b$ for some non-negative integers $a$ and $b$. Adding one Rp 2000 note,
$$k+1 = (k-1) + 2 = 2(a+1) + 5b,$$
so $P(k+1)$ holds.

By strong induction, $P(n)$ holds for every $n \ge 7$. In other words, every purchase of at least Rp 7000 whose price is a multiple of Rp 1000 can be paid with Rp 2000 and Rp 5000 notes.

## Rubric Notes

Point weight printed in the source: 25 points (Marks: 25.00 out of 25.00).

Official completed answer (verbatim from the quiz answer key, fills in square brackets, math in KaTeX):

> Definisikan [$P(n)$] : [$n = 2a + 5b$]; untuk $n \ge 7$ dan $a,b$ adalah bilangan bulat non-negatif dengan fungsi dalam ribuan.
>
> [Basis Step]
>
> Kita akan membuktikan kebenaran pernyataan [$P(7), P(8)$]
>
> [$P(7): 7 = 2 \cdot 1 + 5 \cdot 1$]
>
> [$P(8): 8 = 2 \cdot 4 + 5 \cdot 0$]
>
> Dapat dilihat bahwa pembelian barang dengan nilai tersebut dapat dibayar menggunakan uang Rp 2000,- dan Rp 5000,- saja.
>
> [Inductive Step]
>
> Pada tahap ini kita buktikan [[$P(7) \land P(8) \land \cdots \land P(k)$] $\implies P(k+1)$] berlaku untuk [$k \ge 8$].
>
> Asumsikan hipotesis induksi: [$P(j) : j = 2a + 5b$] benar untuk [semua $7 \le j \le k$ dan $k \ge 8$] dan $a,b$ adalah bilangan bulat non-negatif
>
> Perlu diselidiki apakah [$P(k+1) : k+1 = 2a + 5b$] juga berlaku dengan $a,b$ adalah bilangan bulat non-negatif.
>
> Dari hipotesis induksi di atas, dapat dilihat bahwa [$P(k-1)$] bernilai benar karena [$7 \le k-1 \le k$ dan $k \ge 8$]
>
> Pernyataan tersebut dapat ditulis sebagai persamaan:
>
> [$k - 1 = 2a + 5b$; dengan $a$ dan $b$ bilangan bulat non negatif]
>
> $\iff$ [$k + 1 - 2 = 2a + 5b$]
>
> $\iff$ [$k + 1 = 2(a+1) + 5b$]
>
> atau dapat diartikan bahwa pembelian barang dengan nilai [$k + 1$] ribu rupiah dapat dibayar dengan uang Rp 2000,- dan Rp5000,-
>
> Maka terbukti bahwa [[$P(7) \land P(8) \land \cdots \land P(k)$] $\implies P(k+1)$] berlaku untuk [$k \ge 8$].
>
> Kesimpulannya: [$P(n)$] benar atau berlaku pernyataan "setiap pembelian barang sebesar dengan minimal Rp 7000,- atau lebih dapat dibayar dengan menggunakan uang Rp. 2000,- dan Rp 5000,-"
