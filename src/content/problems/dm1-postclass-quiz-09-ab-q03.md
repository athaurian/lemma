---
id: dm1-postclass-quiz-09-ab-q03
course: dm1
academic_year: 2025/2026
term: Odd
assessment_type: quiz
assessment_title: Post-Class Quiz 09 – Soal B (Discrete Mathematics 1)
paper_slug: dm1-postclass-quiz-09-b
question_number: 1
question_label: B-1
points: 50
language: id
topics:
- strong-induction
difficulty: 2
question_format: open
verification: rubric-verified
rubric_typo_suspected: true
source_files:
- md_01/quizzes/postcq_09_ab_solusi.pdf (p. 3)
rubric_files:
- md_01/quizzes/postcq_09_ab_solusi.pdf (p. 3)
has_diagram: false
has_illegible: false
audit_notes:
- 'Rubric-only unit: the statement was recovered from the solution PDF, which restates it. No separate problem sheet exists in the archive.'
- Academic year and term inferred from the printed date (Jumat, 14 November 2025).
- The official final induction line prints $k \ge 28$ but the argument needs $k \ge 32$ (rubric_typo_suspected).
duplicate_of: null
also_appeared_in:
- dm1-postclass-quiz-09-ab-q01
---

## Problem

1. [50 poin] Menggunakan strong induction, buktikan bahwa sembarang bilangan bulat $n \ge 28$ dapat dinyatakan ke dalam $n = 8a + 5b$, dengan $a, b \in \mathbb{Z}^+ \cup \{0\}$.

## Hint

Use strong induction on $n$ with the five base cases $28$ through $32$. In the inductive step write $k+1 = (k-4) + 5$ and apply the hypothesis to $k-4$, which is at least $28$ once $k \ge 32$.

## Solution

Let $P(n)$ be the statement that $n = 8a + 5b$ for some $a, b \in \mathbb{Z}^+ \cup \{0\}$.

**Base cases.** $28 = 8 \cdot 1 + 5 \cdot 4$, $29 = 8 \cdot 3 + 5 \cdot 1$, $30 = 8 \cdot 0 + 5 \cdot 6$, $31 = 8 \cdot 2 + 5 \cdot 3$ and $32 = 8 \cdot 4 + 5 \cdot 0$, so $P(28)$ through $P(32)$ hold.

**Inductive step.** Let $k \ge 32$ and assume $P(j)$ holds for every $28 \le j \le k$. Then $k - 4 \ge 28$ and $k - 4 \le k$, so the hypothesis gives $k - 4 = 8a + 5b$ for some $a, b \in \mathbb{Z}^+ \cup \{0\}$. Hence
$$k + 1 = (k - 4) + 5 = 8a + 5b + 5 = 8a + 5(b + 1) = 8p + 5q$$
with $p = a$ and $q = b + 1$, both in $\mathbb{Z}^+ \cup \{0\}$. Therefore $P(k+1)$ holds.

**Conclusion.** By strong induction, $P(n)$ holds for every integer $n \ge 28$.

## Rubric Notes

Point weight printed in the source: 50 points. No partial-credit scheme is printed. The file provides the official worked solution.

Official solution, verbatim (math in KaTeX):
- Misalkan $P(n)$: $n = 8a + 5b$, dengan $a, b \in \mathbb{Z}^+ \cup \{0\}$, dan $n \ge 28$
- Langkah basis: $28 = 8 \cdot 1 + 5 \cdot 4$, $29 = 8 \cdot 3 + 5 \cdot 1$, $30 = 8 \cdot 0 + 5 \cdot 6$, $31 = 8 \cdot 2 + 5 \cdot 3$, $32 = 8 \cdot 4 + 5 \cdot 0$
- Langkah induktif: asumsikan $P(j)$ benar untuk $28 \le j \le k$ dengan $k \ge 32$ (opsional, yaitu bahwa $j = 8a + 5b$ dengan $a, b \in \mathbb{Z}^+ \cup \{0\}$)
- Akan dibuktikan bahwa $P(k+1)$ benar (bahwa $k+1 = 8p + 5q$, dengan $p, q \in \mathbb{Z}^+ \cup \{0\}$)
- $k+1 = k-4+5 = 8a+5b+5$ (karena $28 \le k-4 \le k$ untuk $k \ge 32$ sehingga $k-4 = 8a+5b$) $= 8a+5(b+1) = 8p+5q$ dengan $p = a$ dan $q = b+1$
- Official restriction (verbatim): [tidak boleh menjadikan $P(k)$ maupun $P(k+1)$ menjadi operand, contohnya menuliskan: $P(k+1) = P(k) + 5$]
- Official conclusion line (verbatim): Dengan demikian terbukti $P(28) \wedge P(29) \wedge \cdots \wedge P(k) \to P(k+1)$ untuk $k \ge 28$
- Alternatif jawaban (verbatim): mengarahkan penjabaran $k+1 = k-7+8$, maka perlu dipastikan bahwa jumlah Langkah basis, batas minimum $k$ pada hipotesi induksi, seta pembuktian induksinya sesuai

[Verification Note: bound slip] The official conclusion line prints "untuk $k \ge 28$", but the argument uses $k-4 \ge 28$, which needs $k \ge 32$, and the official hypothesis just above is stated for $k \ge 32$. For $28 \le k \le 31$ the conclusion $P(k+1)$ is already a base case, so the claim is true. All base cases and representations were rechecked with Python.

The source prints a semicolon after $k-7+8$, shown here as a comma. The words "hipotesi" and "seta" are printed as such in the source.
