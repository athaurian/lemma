---
id: "dm1-preclass-quiz-10-q03"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 10 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-10"
question_number: 3
question_label: "3"
points: 25
language: "id"
topics:
  - "mathematical-induction"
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
  - "The official answer defines P(n) as 'perangko senilai Rp n atau lebih', while the inductive step argues about an exact composition of Rp k. The Solution states the precise exact-value claim that makes the argument valid."
  - "The archived attempt scored 23.08/25.00 on this question. The exported 'Correct answer' is the official key and is independent of the attempt."
  - "Academic year and term inferred from the printed quiz dates (6 to 9 November 2026)."
---

## Problem

Buktikan menggunakan induksi matematika biasa (tanpa strong induction) bahwa:

Perangko senilai Rp 7 atau lebih dapat dibuat menggunakan perangko senilai Rp 2 dan Rp 5 saja.

## Hint

Use ordinary induction on the stamp value $n$, starting at $n = 7$. In the step, take a composition of the Rp $k$ stamp: if it contains a Rp 5 stamp, swap that stamp for three Rp 2 stamps. If it is made only of Rp 2 stamps, swap two Rp 2 stamps for one Rp 5 stamp.

## Solution

Let $P(n)$ be the statement that a combination of Rp 2 and Rp 5 stamps has total value exactly $n$, that is, $n = 2a + 5b$ for non-negative integers $a$ and $b$. The official answer phrases $P(n)$ as "perangko senilai Rp $n$ atau lebih", but the case analysis composes the exact value $n$, so the proof below uses that precise claim. We prove $P(n)$ for every $n \ge 7$ by ordinary induction.

**Base case ($n = 7$).** $7 = 1 \cdot 2 + 1 \cdot 5$, one Rp 2 stamp and one Rp 5 stamp.

**Inductive step.** Let $k \ge 7$ and assume $P(k)$, so $k = 2a + 5b$ for non-negative integers $a$ and $b$.

- If $b \ge 1$, replace one Rp 5 stamp by three Rp 2 stamps: $k+1 = 2a + 5b + 1 = 2(a+3) + 5(b-1)$.
- If $b = 0$, then $k = 2a$ is even, and $k \ge 7$ forces $a \ge 4$. Replace two Rp 2 stamps by one Rp 5 stamp: $k+1 = 2a + 1 = 2(a-2) + 5$.

In both cases $P(k+1)$ is true. By ordinary induction, every value $n \ge 7$ can be made from Rp 2 and Rp 5 stamps.

## Rubric Notes

Point weight printed in the source: 25 points (Marks: 25.00 out of 25.00).

Official completed answer (verbatim from the quiz answer key, math in KaTeX):

> Buktikan menggunakan induksi matematika biasa (tanpa strong induction) bahwa:
>
> Perangko senilai Rp 7 atau lebih dapat dibuat menggunakan perangko senilai Rp 2 dan Rp 5 saja.
>
> Definisikan [$P(n)$] sebagai pernyataan "perangko senilai Rp $n$ atau lebih dapat dibuat dengan menggunakan perangko Rp 2 dan Rp 5 saja"
>
> [Basis Step]
>
> Kita akan membuktikan kebenaran pernyataan [$P(7)$]
>
> [$P(7): 7 = 1 \times 2 + 1 \times 5$]
>
> Dapat dilihat bahwa perangko dengan nilai tersebut dapat dibuat dengan menggunakan perangko Rp 2 dan Rp 5 saja sehingga terbukti pernyataan [$P(7)$] benar
>
> [Inductive Step]
>
> Asumsikan bahwa hipotesis induksi berlaku yaitu: [$P(k)$] benar untuk [$k \ge 7$]
>
> Selanjutnya perlu ditunjukkan bahwa [$P(k+1)$] juga berlaku
>
> Maka ada dua kemungkinan yaitu:
>
> Jika perangko Rp k HANYA dibentuk dari perangko senilai Rp 2
>
> Pada kemungkinan ini, k+1 dapat dibuat dengan [mengganti 2 lembar Rp 2 dengan 1 lembar Rp 5]
>
> Jika perangko Rp k dibentuk dari minimal 1 perangko senilai [Rp 5]
>
> Pada kemungkinan ini, k+1 dapat dibuat dengan [mengganti 1 lembar Rp 5 dengan 3 lembar Rp 2]
>
> Maka terbukti bahwa [$P(k) \to P(k+1)$] berlaku
>
> Kesimpulannya: perangko senilai Rp 7 atau lebih dapat dibuat dengan menggunakan perangko Rp 2 dan Rp 5 saja
