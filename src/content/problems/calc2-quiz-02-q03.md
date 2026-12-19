---
id: "calc2-quiz-02-q03"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 2 Kalkulus 2 - Kode Soal A (Calculus 2)"
paper_slug: "calc2-quiz-02-a"
question_number: 3
question_label: "3A"
points: 35
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 2 Paket A.pdf (p. 3-4)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 2 Paket A.pdf (p. 3-4)"
has_diagram: false
audit_notes:
  - "Rubric-only unit: no question paper exists. The Problem section is recovered from the question stem printed in the solution sheet."
  - "Paket A and Paket B are two quiz codes. Each packet is filed as its own paper."
  - "Academic year and term inferred from the printed date (27 Februari 2026) as 2025/2026 Even."
  - "The official solution prints the comparison b_n = 1/n but computes the limit for b_n = 1/sqrt(n). The divergence conclusion is correct."
---

## Problem

Selidiki apakah deret berikut konvergen atau divergen.

$$\sum_{n=1}^{\infty} \frac{n+2}{n^{3/2}+7}$$

## Hint

Compare with the $p$-series $\sum n^{-1/2}$ using the limit comparison test. The terms behave like $n/n^{3/2}=n^{-1/2}$.

## Solution

Let $a_n = \frac{n+2}{n^{3/2}+7}$ and compare with $b_n = \frac{1}{\sqrt n} = n^{-1/2}$:

$$L = \lim_{n\to\infty}\frac{a_n}{b_n} = \lim_{n\to\infty}\frac{(n+2)\sqrt n}{n^{3/2}+7} = \lim_{n\to\infty}\frac{n^{3/2}+2\sqrt n}{n^{3/2}+7} = \lim_{n\to\infty}\frac{1+\frac{2}{n}}{1+\frac{7}{n^{3/2}}} = 1.$$

Since $0<L<\infty$ and $\sum_{n=1}^\infty \frac{1}{\sqrt n}$ is a $p$-series with $p=1/2\le1$, which diverges, the limit comparison test shows that $\sum_{n=1}^\infty \frac{n+2}{n^{3/2}+7}$ diverges.

## Rubric Notes

Point weight printed in the source: 35 points.

Official solution, transcribed from the solution sheet (math in KaTeX):

Misalkan $a_n = \frac{n+2}{n^{3/2}+7}$. Pilih pembanding $b_n = \frac{1}{n}$. Hitung,

$$L = \lim_{n\to\infty}\frac{a_n}{b_n} = \lim_{n\to\infty}\frac{\frac{n+2}{n^{3/2}+7}}{\frac{1}{n}} = \lim_{n\to\infty}\frac{n^{3/2}+2n}{n^{3/2}+7} = \lim_{n\to\infty}\frac{1+\frac{2}{n^{1/2}}}{1+\frac{7}{n^{3/2}}} = \frac{1+0}{1+0} = 1.$$

$\iff L = 1$. Karena $\sum_{n=1}^{\infty} b_n = \sum_{n=1}^{\infty} \frac{1}{n}$ merupakan deret harmonik dan diketahui divergen dan $0<L<\infty$, maka menurut teorema uji banding limit $\sum_{n=1}^{\infty} a_n = \sum_{n=1}^{\infty} \frac{n+2}{n^{3/2}+7}$ divergen.

Official grading breakdown, verbatim:

| Keterangan | Nilai Max |
| --- | --- |
| Menguji barisan dengan metode yang sesuai | 25 |
| - Memilih metode uji banding limit | [5] |
| - Memilih pembanding $b_n$ yang benar | [7] |
| - Menghitung limit $a_n/b_n$ dengan metode yang benar | [10] |
| - Hasil limit tak hingga $L$ benar berdasarkan $b_n$ yang dipilih | [3] |
| Catatan: jika metode berbeda namun proses dan hasil nya benar tetap full marks | |
| Memberikan kesimpulan yang benar berdasarkan nilai limit $L$ dan konvergensi/divergensi $\sum_{n=1}^{\infty} b_n$ (Divergen) (jika hanya menyebutkan divergen [3]) | 10 |
| Total | 35 |

[Verification Note: SymPy gives $\lim_{n\to\infty}\frac{a_n}{1/n} = \infty$ and $\lim_{n\to\infty}\frac{a_n}{n^{-1/2}} = 1$. The displayed computation, which ends at $L=1$, is the one for $b_n=n^{-1/2}$, not the printed $b_n=1/n$. Since $\sum n^{-1/2}$ diverges ($p=1/2\le1$), the conclusion "divergen" is correct.]
