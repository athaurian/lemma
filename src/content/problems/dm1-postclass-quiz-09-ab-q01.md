---
id: dm1-postclass-quiz-09-ab-q01
course: dm1
academic_year: 2025/2026
term: Odd
assessment_type: quiz
assessment_title: Post-Class Quiz 09 – Soal A (Discrete Mathematics 1)
paper_slug: dm1-postclass-quiz-09-a
question_number: 1
question_label: A-1
points: 50
language: id
topics:
- strong-induction
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- md_01/quizzes/postcq_09_ab_solusi.pdf (p. 1)
rubric_files:
- md_01/quizzes/postcq_09_ab_solusi.pdf (p. 1)
has_diagram: false
has_illegible: false
audit_notes:
- 'Rubric-only unit: the statement was recovered from the solution PDF, which restates it. No separate problem sheet exists in the archive.'
- Academic year and term inferred from the printed date (Jumat, 14 November 2025).
duplicate_of: dm1-postclass-quiz-09-ab-q03
also_appeared_in:
- dm1-postclass-quiz-09-ab-q03
---

## Problem

1. [50 poin] Menggunakan strong induction, buktikan bahwa sembarang bilangan bulat $n \ge 32$ dapat dinyatakan ke dalam $n = 9a + 5b$, dengan $a, b \in \mathbb{Z}^+ \cup \{0\}$.

## Hint

Use strong induction on $n$ with the five base cases $32$ through $36$. In the inductive step write $k+1 = (k-4) + 5$ and apply the hypothesis to $k-4$, which is at least $32$ once $k \ge 36$.

## Solution

Let $P(n)$ be the statement that $n = 9a + 5b$ for some $a, b \in \mathbb{Z}^+ \cup \{0\}$.

**Base cases.** $32 = 9 \cdot 3 + 5 \cdot 1$, $33 = 9 \cdot 2 + 5 \cdot 3$, $34 = 9 \cdot 1 + 5 \cdot 5$, $35 = 9 \cdot 0 + 5 \cdot 7$ and $36 = 9 \cdot 4 + 5 \cdot 0$, so $P(32)$ through $P(36)$ hold.

**Inductive step.** Let $k \ge 36$ and assume $P(j)$ holds for every $32 \le j \le k$. Then $k - 4 \ge 32$ and $k - 4 \le k$, so the hypothesis gives $k - 4 = 9a + 5b$ for some $a, b \in \mathbb{Z}^+ \cup \{0\}$. Hence
$$k + 1 = (k - 4) + 5 = 9a + 5b + 5 = 9a + 5(b + 1) = 9p + 5q$$
with $p = a$ and $q = b + 1$, both in $\mathbb{Z}^+ \cup \{0\}$. Therefore $P(k+1)$ holds.

**Conclusion.** By strong induction, $P(n)$ holds for every integer $n \ge 32$.

## Rubric Notes

Point weight printed in the source: 50 points. No partial-credit scheme is printed. The file provides the official worked solution.

Official solution, verbatim (math in KaTeX):
- Misalkan $P(n)$: $n = 9a + 5b$, dengan $a, b \in \mathbb{Z}^+ \cup \{0\}$, dan $n \ge 32$
- Langkah basis: $32 = 9 \cdot 3 + 5 \cdot 1$, $33 = 9 \cdot 2 + 5 \cdot 3$, $34 = 9 \cdot 1 + 5 \cdot 5$, $35 = 9 \cdot 0 + 5 \cdot 7$, $36 = 9 \cdot 4 + 5 \cdot 0$
- Langkah induktif: asumsikan $P(j)$ benar untuk $32 \le j \le k$ dengan $k \ge 36$ (yaitu bahwa $j = 9a + 5b$ dengan $a, b \in \mathbb{Z}^+ \cup \{0\}$)
- Akan dibuktikan bahwa $P(k+1)$ benar (bahwa $k+1 = 9p + 5q$, dengan $p, q \in \mathbb{Z}^+ \cup \{0\}$)
- $k+1 = k-4+5 = 9a+5b+5$ (karena $32 \le k-4 \le k$ untuk $k \ge 36$ sehingga $k-4 = 9a+5b$) $= 9a+5(b+1) = 9p+5q$ dengan $p = a$ dan $q = b+1$
- Official restriction (verbatim): [tidak boleh menjadikan $P(k)$ maupun $P(k+1)$ menjadi operand, contohnya menuliskan: $P(k+1) = P(k) + 5$]
- Alternatif jawaban (verbatim): mengarahkan penjabaran $k+1 = k-8+9$, maka perlu dipastikan bahwa jumlah Langkah basis, batas minimum $k$ pada hipotesi induksi, seta pembuktian induksinya sesuai

The source prints a semicolon after $k-8+9$, shown here as a comma. The words "hipotesi" and "seta" are printed as such in the source.
